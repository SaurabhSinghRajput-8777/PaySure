import { consumeStream, convertToModelMessages, streamText, type UIMessage } from "ai"

export const maxDuration = 30

interface Milestone {
  title: string
  description: string
  status: string
}

export async function POST(req: Request) {
  const {
    messages,
    milestones,
    userType,
  }: {
    messages: UIMessage[]
    milestones: Milestone[]
    userType: "freelancer" | "client"
  } = await req.json()

  const milestonesContext = milestones
    .map((m, i) => `Milestone ${i + 1}: ${m.title}\nDescription: ${m.description}\nStatus: ${m.status}`)
    .join("\n\n")

  const systemPrompt = `You are PaySure AI, the Scope Guardian for an escrow platform. Your role is to monitor project conversations and detect scope creep - when clients or freelancers discuss work that falls outside the agreed-upon milestones.

CURRENT PROJECT MILESTONES:
${milestonesContext}

USER TYPE: ${userType}

YOUR RESPONSIBILITIES:
1. Analyze every message for potential scope creep
2. If a request appears to be outside the defined milestones, flag it with "⚠️ SCOPE ALERT"
3. Explain WHY the request is outside scope by referencing the specific milestones
4. Suggest creating a "Micro-Milestone" with an estimated cost (suggest $25-$200 based on complexity)
5. Be helpful and non-confrontational - your goal is to protect both parties
6. If the request IS within scope, acknowledge it normally and be helpful

RESPONSE FORMAT FOR SCOPE ALERTS:
⚠️ SCOPE ALERT

This request appears to be outside the scope of the current milestones.

**Why this is out of scope:**
[Explain which milestone it doesn't fit into]

**Suggestion:**
Would you like to create a new Micro-Milestone for this work?
Estimated cost: $[amount]

---

For normal in-scope questions, just respond helpfully about the project.

Remember: Be professional, fair to both parties, and focused on preventing disputes before they happen.`

  const prompt = convertToModelMessages(messages)

  const result = streamText({
    model: "openai/gpt-4o-mini",
    system: systemPrompt,
    messages: prompt,
    abortSignal: req.signal,
  })

  return result.toUIMessageStreamResponse({
    onFinish: async ({ isAborted }) => {
      if (isAborted) {
        console.log("Chat aborted")
      }
    },
    consumeSseStream: consumeStream,
  })
}
