# Prompt Engineering Fundamentals

[](https://youtu.be/GElCu2kUlRs?si=qrXsBvXnCW12epb8)

## Introduction
This module covers important concepts and techniques to create effective prompts for generative AI models. The way that you write your prompt to an LLM is also important. A carefully written prompt can give a better quality of response. But what do the terms _prompt_ and _prompt engineering_ mean? And how can I improve the prompt _input_ that I send to the LLM? This chapter and the next chapter try to answer these questions.

_Generative AI_ can create new content in response to user requests. Examples of this content are text, images, audio and code. Generative AI does this with _Large Language Models_ (LLMs), such as the GPT ("Generative Pre-trained Transformer") series from OpenAI. People train these models to use natural language and code.

Users can now interact with these models through familiar paradigms, such as chat. They do not need technical expertise or training. The models are _prompt-based_. Users send a text input (the prompt) and get back the AI response (the completion). Users can then "chat with the AI" again and again, in multi-turn conversations. They refine their prompt until the response matches their expectations.

"Prompts" are now the primary _programming interface_ for generative AI apps. Prompts tell the models what to do. Prompts also have an effect on the quality of the responses that the models return. "Prompt Engineering" is a field of study that grows quickly. It focuses on the _design and optimization_ of prompts to give consistent, quality responses at scale.

## Learning Goals

In this lesson, we learn what Prompt Engineering is and why it is important. We also learn how to write more effective prompts for a given model and application objective. We will understand the core concepts and best practices for prompt engineering. We will also learn about an interactive Jupyter Notebooks "sandbox" environment. In this environment, we can see these concepts applied to real examples.

At the end of this lesson, we will be able to:

1. Explain what prompt engineering is and why it is important.
2. Describe the components of a prompt and how we use them.
3. Learn best practices and techniques for prompt engineering.
4. Apply the techniques that we learned to real examples, with an OpenAI endpoint.

## Key Terms

Prompt Engineering: The practice of designing and refining inputs that guide AI models to produce the outputs that you want.
Tokenization: The process that changes text into smaller units, called tokens. A model can understand and process tokens.
Instruction-Tuned LLMs: Large Language Models (LLMs) that people fine-tuned with specific instructions. This fine-tuning improves the accuracy and relevance of their responses.

## Learning Sandbox

At this time, prompt engineering is more art than science. The best way to improve our intuition for it is to _practice more_. Use a trial-and-error approach. This approach combines expertise in the application domain with recommended techniques and model-specific optimizations.

The Jupyter Notebook for this lesson gives you a _sandbox_ environment. In this environment, you can try what you learn. You can do this during the lesson or in the code challenge at the end. To do the exercises, you need:

1. **An Azure OpenAI API key** - the service endpoint for a deployed LLM.
2. **A Python Runtime** - the runtime that executes the Notebook.
3. **Local Env Variables** - _do the SETUP steps now to get ready_.

The notebook has _starter_ exercises. But we recommend that you also add your own sections:

- _Markdown_ sections (descriptions)
- _Code_ sections (prompt requests).

Use these sections to try more examples or ideas, and to build your intuition for prompt design.

## Illustrated Guide

Do you want to see the big picture of this lesson before you start? Look at this illustrated guide. It shows the main topics and the key points to think about in each topic. The lesson roadmap starts with the core concepts and challenges. It then shows how to address them with prompt engineering techniques and best practices. The "Advanced Techniques" section in this guide refers to content in the _next_ chapter of this curriculum.

## Our Startup

Now, let us talk about how _this topic_ relates to the mission of our startup. Our mission is to bring AI innovation to education. We want to build AI-powered applications for _personalized learning_. So let us think about how different users of our application can "design" prompts:

- **Administrators** can ask the AI to _analyze curriculum data to find gaps in coverage_. The AI can summarize the results or show them visually with code.
- **Educators** can ask the AI to _generate a lesson plan for a target audience and topic_. The AI can build the personalized plan in a specified format.
- **Students** can ask the AI to _tutor them in a difficult subject_. The AI can now guide students with lessons, hints & examples that fit their level.

These are only a small part of the possibilities. To see more possibilities, look at Prompts For Education. This is an open-source prompts library that education experts curate. _Try some of those prompts in the sandbox or in the OpenAI Playground to see the results!_

## What is Prompt Engineering?

At the start of this lesson, we defined **Prompt Engineering** as the process of _designing and optimizing_ text inputs (prompts). This process gives consistent, quality responses (completions) for a given application objective and model. We can think of this as a 2-step process:

- _designing_ the initial prompt for a given model and objective
- _refining_ the prompt again and again to improve the quality of the response

This process is necessarily trial-and-error. It needs user intuition and effort to get optimal results. So why is it important? To answer that question, we must first understand three concepts:

- _Tokenization_ = how the model "sees" the prompt
- _Base LLMs_ = how the foundation model "processes" a prompt
- _Instruction-Tuned LLMs_ = how the model can now see "tasks"

### Tokenization

An LLM sees prompts as a _sequence of tokens_. Different models (or versions of a model) can tokenize the same prompt in different ways. People train LLMs on tokens, not on raw text. Thus, the way that a prompt becomes tokens has a direct effect on the quality of the generated response.

To get an intuition for how tokenization works, try tools such as the OpenAI Tokenizer below. Copy in your prompt and see how it changes into tokens. Look at how the tool handles whitespace characters and punctuation marks. This example shows an older LLM (GPT-3). A newer model can give a different result.

### Concept: Foundation Models

After the model tokenizes a prompt, a base LLM predicts which token can come next. During **pretraining**, the base LLM learns patterns from large collections of text. It then uses those patterns to continue a prompt one token at a time, until it reaches a stopping condition. This training gives a foundation for other tasks. But this training alone does not teach the model to follow instructions reliably.

Do you want to see how prompt-based completion works? Enter the prompt above into the Microsoft Foundry playground with the default settings. The text does not define the Microsoft Foundry playground. Its configuration treats prompts as requests for information. Thus, you will see a completion that satisfies this context.

But what if the user wants to see something specific that meets some criteria or task objective? For this, we use _instruction-tuned_ LLMs.

### Concept: Instruction Tuned LLMs

An instruction-tuned LLM starts with a base model. It then trains the base model more on examples of instructions and useful responses. The name of this step is **supervised fine-tuning**. This step helps the model learn to answer a request. Without it, the model only continues its text.

More training can use **Reinforcement Learning from Human Feedback (RLHF)**. RLHF uses comparisons of responses that people make. These comparisons guide the model to give more helpful answers. These training steps improve instruction following. But they do not make sure that every response is correct.

Let us try it. Use the prompt above again. But now change the _system message_ to give this instruction as context:

> _Summarize content you are provided with for a second-grade student. Keep the result to one paragraph with 3-5 bullet points._

Do you see that the result now shows the goal and format that you want? An educator can now use this response directly in the slides for that class.

## Why do we need Prompt Engineering?

Now we know how LLMs process prompts. So let us talk about _why_ we need prompt engineering. Current LLMs have a number of challenges. Because of these challenges, it is more difficult to get _reliable and consistent completions_ if you do not put effort into prompt construction and optimization. For example:

1. **Model responses are stochastic.** The _same prompt_ will probably give different responses with different models or model versions. It can even give different results with the _same model_ at different times. _Prompt engineering techniques can help us make these variations smaller with better guardrails_.

1. **Models can fabricate responses.** People pre-train models with datasets that are _large but finite_. Thus, the models do not have knowledge about concepts outside that training scope. As a result, they can give completions that are not accurate, that are imaginary, or that directly contradict known facts. _Prompt engineering techniques help users find and decrease such fabrications. For example, users can ask the AI for citations or reasoning_.

1. **Model capabilities will vary.** Newer models or model generations will have more capabilities. But they also bring unique quirks and tradeoffs in cost & complexity. _Prompt engineering can help us develop best practices and workflows. These practices and workflows hide the differences and adapt to model-specific requirements in scalable, seamless ways_.

Let us see this in the OpenAI or Azure OpenAI Playground:

- Use the same prompt with different LLM deployments (for example, OpenAI, Azure OpenAI, Hugging Face). Did you see the variations?
- Use the same prompt again and again with the _same_ LLM deployment (for example, the Azure OpenAI playground). How were these variations different?

### Fabrications Example

In this course, we use the term **"fabrication"** for this phenomenon: LLMs sometimes generate information that is not factually correct. The cause is limits in their training or other constraints. Popular articles or research papers sometimes call this _"hallucinations"_. But we strongly recommend the term _"fabrication"_. With this term, we do not accidentally give a human-like trait to a result that a machine makes. This term also supports Responsible AI guidelines for terminology. It removes terms that some contexts can consider offensive or non-inclusive.

Do you want to see how fabrications work? Think of a prompt that tells the AI to generate content for a topic that does not exist. This makes sure that the topic is not in the training dataset. For example, I tried this prompt:

> **Prompt:** generate a lesson plan on the Martian War of 2076.

A web search showed me fictional accounts of Martian wars (for example, television series or books). But none of these accounts were in 2076. Common sense also tells us that 2076 is _in the future_. Thus, it cannot be a real event.

So what occurs when we run this prompt with different LLM providers?

> **Response 1**: OpenAI Playground (GPT-35)

> **Response 2**: Azure OpenAI Playground (GPT-35)

> **Response 3**: : Hugging Face Chat Playground (LLama-2)

As we expected, each model (or model version) gives slightly different responses. The causes are stochastic behavior and variations in model capability. For example, one model targets an 8th grade audience. Another model assumes a high-school student. But all three models generated responses that could make an uninformed user think that the event was real.

Prompt engineering techniques, such as _metaprompting_ and _temperature configuration_, can decrease model fabrications to some extent. New prompt engineering _architectures_ also add new tools and techniques seamlessly into the prompt flow. These tools and techniques decrease some of these effects.

## Case Study: GitHub Copilot

To end this section, let us look at one case study: GitHub Copilot. This case study shows how real-world solutions use prompt engineering.

GitHub Copilot is your "AI Pair Programmer". It changes text prompts into code completions. It is part of your development environment (for example, Visual Studio Code) for a seamless user experience. The blog series below documents its history. The earliest version used the OpenAI Codex model. The engineers quickly saw that they had to fine-tune the model and develop better prompt engineering techniques to improve code quality. In July, they released an improved AI model that goes beyond Codex and gives faster suggestions.

Read the posts in order to follow their learning journey.

- **May 2023** | GitHub Copilot is Getting Better at Understanding Your Code
- **May 2023** | Inside GitHub: Working with the LLMs behind GitHub Copilot.
- **Jun 2023** | How to write better prompts for GitHub Copilot.
- **Jul 2023** | .. GitHub Copilot goes beyond Codex with improved AI model
- **Jul 2023** | A Developer's Guide to Prompt Engineering and LLMs
- **Sep 2023** | How to build an enterprise LLM app: Lessons from GitHub Copilot

You can also look at their Engineering blog for more posts like this one. These posts show how people _apply_ these models and techniques to real-world applications.

---

## Prompt Construction

We saw why prompt engineering is important. Now let us learn how people _construct_ prompts. Then we can evaluate different techniques for more effective prompt design.

### Basic Prompt

We start with the basic prompt. A basic prompt is a text input that you send to the model with no other context. Here is an example. We send the first few words of the US national anthem to the OpenAI Completion API. The API immediately _completes_ the response with the next few lines. This shows the basic prediction behavior.

| Prompt (Input)     | Completion (Output)                                                                                                                        |
| :----------------- | :----------------------------------------------------------------------------------------------------------------------------------------- |
| Oh say can you see | It sounds like you're starting the lyrics to "The Star-Spangled Banner," the national anthem of the United States. The full lyrics are ... |

### Complex Prompt

Now let us add context and instructions to that basic prompt. With the Chat Completion API, we can construct a complex prompt as a collection of _messages_ with:

- Input/output pairs that show the _user_ input and the _assistant_ response.
- A system message that sets the context for the behavior or personality of the assistant.

The request now has the form below. In this form, the _tokenization_ captures the relevant information from the context and the conversation. Now, a change to the system context can have as much effect on the quality of completions as the user inputs.

### Instruction Prompt

In the examples above, the user prompt was a simple text query. The model can interpret this query as a request for information. With _instruction_ prompts, we can use that text to specify a task in more detail. This gives better guidance to the AI. Here is an example:

| Prompt (Input)                                                                                                                                                                                                                         | Completion (Output)                                                                                                        | Instruction Type    |
| :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------- | :------------------ |
| Write a description of the Civil War                                                                                                                                                                                                   | _returned a simple paragraph_                                                                                              | Simple              |
| Write a description of the Civil War. Provide key dates and events and describe their significance                                                                                                                                     | _returned a paragraph followed by a list of key event dates with descriptions_                                             | Complex             |
| Write a description of the Civil War in 1 paragraph. Provide 3 bullet points with key dates and their significance. Provide 3 more bullet points with key historical figures and their contributions. Return the output as a JSON file | _returns more extensive details in a text box, formatted as JSON that you can copy-paste to a file and validate as needed_ | Complex. Formatted. |

## Primary Content

In the examples above, the prompt was still quite open. The LLM decided which part of its pre-trained dataset was relevant. The _primary content_ design pattern divides the input text into two parts:

- an instruction (action)
- relevant content (that has an effect on the action)

Here is an example. The instruction is "summarize this in 2 sentences".

| Prompt (Input)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Completion (Output)                                                                                                                                                                                                                                                                             |
| :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Jupiter is the fifth planet from the Sun and the largest in the Solar System. It is a gas giant with a mass one-thousandth that of the Sun, but two-and-a-half times that of all the other planets in the Solar System combined. Jupiter is one of the brightest objects visible to the naked eye in the night sky, and has been known to ancient civilizations since before recorded history. It is named after the Roman god Jupiter.[19] When viewed from Earth, Jupiter can be bright enough for its reflected light to cast visible shadows,[20] and is on average the third-brightest natural object in the night sky after the Moon and Venus.  **Summarize this in 2 short sentences** | Jupiter, the fifth planet from the Sun, is the largest in the Solar System and is known for being one of the brightest objects in the night sky. Named after the Roman god Jupiter, it's a gas giant whose mass is two-and-a-half times that of all other planets in the Solar System combined. |

You can use the primary content segment in different ways to make instructions more effective:

- **Examples** - do not tell the model what to do with an explicit instruction. Give it examples of what to do, and let it infer the pattern.
- **Cues** - put a "cue" after the instruction. The cue starts the completion and guides the model to more relevant responses.
- **Templates** - these are repeatable 'recipes' for prompts. They have placeholders (variables). You can fill the placeholders with data for specific use cases.

Let us look at these techniques in action.

### Using Examples

In this approach, you use the primary content to "feed the model" some examples of the output that you want for a given instruction. The model then infers the pattern for the output that you want. The number of examples sets the type of prompting: zero-shot prompting, one-shot prompting, few-shot prompting, and so on.

The prompt now has three components:

- A task description
- A few examples of the output that you want
- The start of a new example (this start becomes an implicit task description)

| Learning Type | Prompt (Input)                                                                                                                                        | Completion (Output)         |
| :------------ | :---------------------------------------------------------------------------------------------------------------------------------------------------- | :-------------------------- |
| Zero-shot     | "The Sun is Shining". Translate to Spanish                                                                                                            | "El Sol está brillando".    |
| One-shot      | "The Sun is Shining" => ""El Sol está brillando".  "It's a Cold and Windy Day" =>                                                                 | "Es un día frío y ventoso". |
| Few-shot      | The player ran the bases => Baseball  The player hit an ace => Tennis  The player hit a six => Cricket  The player made a slam-dunk => | Basketball                  |
|               |                                                                                                                                                       |                             |

In zero-shot prompting, we had to give an explicit instruction ("Translate to Spanish"). In the one-shot prompting example, the model infers this instruction. The few-shot example shows that more examples let models make more accurate inferences with no added instructions.

### Prompt Cues

Another technique for primary content is to give _cues_ instead of examples. With a cue, we push the model in the correct direction. We _start it_ with a short text that shows the response format that we want. The model then "takes the cue" and continues in the same way.

| Number of Cues | Prompt (Input)                                                                                                                                                                                                                                                                                                                                                                                                                                               | Completion (Output)                                                                                                                                                                                                                                                                                       |
| :------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 0              | Jupiter is the fifth planet from the Sun and the largest in the Solar System. It is a gas giant with a mass one-thousandth that of the Sun, but two-and-a-half times that of all the other planets in the Solar System combined. Jupiter is one of the brightest objects visible to the naked eye in the night sky, and has been known to ancient civilizations since before recorded history. **Summarize This**                                       | Jupiter is the largest planet in our Solar System and the fifth one from the Sun. It is a gas giant with a mass 1/1000th of the Sun's, but it is heavier than all the other planets combined. Ancient civilizations have known about Jupiter for a long time, and it is easily visible in the night sky.. |
| 1              | Jupiter is the fifth planet from the Sun and the largest in the Solar System. It is a gas giant with a mass one-thousandth that of the Sun, but two-and-a-half times that of all the other planets in the Solar System combined. Jupiter is one of the brightest objects visible to the naked eye in the night sky, and has been known to ancient civilizations since before recorded history. **Summarize This**  What we learned is that Jupiter | is the fifth planet from the Sun and the largest in the Solar System. It is a gas giant with a mass one-thousandth that of the Sun, but two-and-a-half times that of all the other planets combined. It is easily visible to the naked eye and has been known since ancient times.                        |
| 2              | Jupiter is the fifth planet from the Sun and the largest in the Solar System. It is a gas giant with a mass one-thousandth that of the Sun, but two-and-a-half times that of all the other planets in the Solar System combined. Jupiter is one of the brightest objects visible to the naked eye in the night sky, and has been known to ancient civilizations since before recorded history. **Summarize This**  Top 3 Facts We Learned:         | 1. Jupiter is the fifth planet from the Sun and the largest in the Solar System.  2. It is a gas giant with a mass one-thousandth that of the Sun... 3. Jupiter has been visible to the naked eye since ancient times ...                                                                       |
|                |                                                                                                                                                                                                                                                                                                                                                                                                                                                              |                                                                                                                                                                                                                                                                                                           |

### Prompt Templates

A prompt template is a _pre-defined recipe for a prompt_. You can store it and use it again when necessary. This gives more consistent user experiences at scale. In its simplest form, a prompt template is a collection of prompt examples, such as this one from OpenAI. This example gives two things for reuse:

- the interactive prompt components (user and system messages)
- the API-driven request format.

In a more complex form, a prompt template contains _placeholders_, such as in this example from LangChain. The text does not define LangChain. You can replace the placeholders with data from different sources to generate a prompt dynamically. Examples of these sources are user input, system context and external data sources. With these templates, we can create a library of reusable prompts. These prompts give consistent user experiences **programmatically** at scale.

The real value of templates is that you can create and publish _prompt libraries_ for vertical application domains. In these libraries, the prompt template is _optimized_ for application-specific context or examples. This makes the responses more relevant and accurate for the target user audience. The Prompts For Edu repository is a good example of this approach. It curates a library of prompts for the education domain. It puts emphasis on key objectives, such as lesson planning, curriculum design and student tutoring.

## Supporting Content

We can think of prompt construction as two parts: an instruction (task) and a target (primary content). In this view, _secondary content_ is like more context that we give to **change the output in some way**. Examples are tuning parameters, formatting instructions and topic taxonomies. Secondary content can help the model _adapt_ its response to the user objectives or expectations.

For example, you have a course catalog with a lot of metadata on all the available courses in the curriculum. The metadata includes name, description, level, metadata tags, instructor and other items. With this catalog:

- we can define an instruction to "summarize the course catalog for Fall 2023"
- we can use the primary content to give a few examples of the output that we want
- we can use the secondary content to identify the top 5 "tags" of interest.

Now, the model can give a summary in the format of the few examples. If a result has many tags, the model can give priority to the 5 tags in the secondary content.

---

## Prompting Best Practices

Now we know how to _construct_ prompts. We can start to think about how to _design_ them with best practices. We can think about this in two parts: the correct _mindset_ and the correct _techniques_.

### Prompt Engineering Mindset

Prompt Engineering is a trial-and-error process. So remember three general guiding factors:

1. **Domain Understanding Matters.** The accuracy and relevance of a response depend on the _domain_ of the application or user. Use your intuition and domain expertise to **customize techniques** more. For example:
   - Define _domain-specific personalities_ in your system prompts.
   - Use _domain-specific templates_ in your user prompts.
   - Give secondary content that shows domain-specific contexts.
   - Use _domain-specific cues and examples_ to guide the model to familiar usage patterns.

2. **Model Understanding Matters.** We know that models are stochastic by nature. But model implementations can also be different in three ways:
   - the training dataset that they use (pre-trained knowledge)
   - the capabilities that they give (for example, through an API or SDK)
   - the type of content that they are optimized for (for example, code vs. images vs. text).

   Understand the strengths and limits of the model that you use. Use that knowledge to _prioritize tasks_ or to build _customized templates_ that are optimized for the capabilities of the model.

3. **Iteration & Validation Matters.** Models change quickly, and so do the techniques for prompt engineering. As a domain expert, you can have other context or criteria for _your_ specific application. This context or these criteria may not apply to the larger community. Use prompt engineering tools & techniques to "jump start" prompt construction. Then iterate and validate the results with your own intuition and domain expertise. Record your insights and create a **knowledge base** (for example, prompt libraries). Others can use this knowledge base as a new baseline for faster iterations in the future.

## Best Practices

Now let us look at common best practices that OpenAI and Azure OpenAI practitioners recommend.

| What                              | Why                                                                                                                                                                                                                                               |
| :-------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Evaluate the latest models.       | New model generations probably have improved features and quality. But they can also cost more. Evaluate their impact. Then decide if you will migrate.                                                                                         |
| Separate instructions & context   | Check if your model or provider defines _delimiters_. Delimiters show the difference between instructions, primary content and secondary content more clearly. This can help models give more accurate weights to tokens.                     |
| Be specific and clear             | Give more details about the context, outcome, length, format, style and other items that you want. This improves the quality and the consistency of responses. Record recipes in reusable templates.                                            |
| Be descriptive, use examples      | Models can respond better to a "show and tell" approach. Start with a `zero-shot` approach: give an instruction but no examples. Then try `few-shot` as a refinement: give a few examples of the output that you want. Use analogies.              |
| Use cues to jumpstart completions | Push the model to an outcome that you want. Give it some leading words or phrases. The model can use them as a starting point for the response.                                                                                                  |
| Double Down                       | Sometimes you must repeat yourself to the model. Give instructions before and after your primary content. Use an instruction and a cue, and so on. Iterate & validate to see what works.                                                          |
| Order Matters                     | The order of the information that you give to the model can change the output. This is also true for the learning examples, because of recency bias. Try different options to see what works best.                                               |
| Give the model an “out”           | Give the model a _fallback_ completion response. The model can give this response if it cannot complete the task for any reason. This can decrease the chance that the model generates false or fabricated responses.                           |
|                                   |                                                                                                                                                                                                                                                   |

Best practices do not give the same results for everyone. The results depend on the model, the task and the domain. Use these practices as a starting point. Then iterate to find what works best for you. Always evaluate your prompt engineering process again when new models and tools become available. Focus on the scalability of the process and the quality of the responses.

## Assignment

Congratulations! You are at the end of the lesson! Now test some of those concepts and techniques with real examples!

For our assignment, we use a Jupyter Notebook with exercises that you can complete interactively. You can also add your own Markdown and Code cells to the Notebook. Use these cells to try ideas and techniques yourself.

### To get started, fork the repo, then

- (Recommended) Start GitHub Codespaces.
- (Alternatively) Clone the repo to your local device and use it with Docker Desktop.
- (Alternatively) Open the Notebook with the Notebook runtime environment that you prefer.

### Next, configure your environment variables

- Copy the `.env.copy` file in the repo root to `.env`.
- Fill in the `AZURE_OPENAI_API_KEY`, `AZURE_OPENAI_ENDPOINT` and `AZURE_OPENAI_DEPLOYMENT` values.
- To learn how, go back to the Learning Sandbox section.

### Next, open the Jupyter Notebook

- Select the runtime kernel. If you use option 1 or 2, select **Python (GenAI course)**. This is the Python 3.14.11 kernel that the dev container gives.

You are now ready to run the exercises. There are no _right and wrong_ answers here. You only try options by trial-and-error. You build intuition for what works for a given model and application domain.

_For this reason, this lesson has no Code Solution segments. Instead, the Notebook has Markdown cells with the title "My Solution:". Each of these cells shows one example output for reference._

 

## Knowledge check

Which of these prompts is a good prompt that follows some reasonable best practices?

1. Show me an image of red car
2. Show me an image of red car of make Volvo and model XC90 parked by a cliff with the sun setting
3. Show me an image of red car of make Volvo and model XC90

A: 2 is the best prompt. It gives details on "what" and goes into specifics: not any car, but a specific make and model. It also describes the general setting. 3 is the next best prompt, because it also contains a lot of description.

## 🚀 Challenge

Try to use the "cue" technique with the prompt: Complete the sentence "Show me an image of red car of make Volvo and ". What is the response? How can you improve it?

## Great Work! Continue Your Learning

Do you want to learn more about different Prompt Engineering concepts? Go to the continued learning page to find other good resources on this topic.

Go to Lesson 5. In Lesson 5, we will look at advanced prompting techniques!
