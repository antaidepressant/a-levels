<!-- A-Level: A1 -->
# Attention Levels

When working with AI agents to produce artefacts, it is *critically important* to be explicit about the level of *human attention* that went into them.

Without such labels, humans have a hard time judging the level of *attention they should invest* in reading an artefact. Human writing takes a lot more time than reading, and heavy AI usage inverts this relationship: asking for hours of human attention for something that took minutes to create is not just a waste of resources; it is inappropriate.

Furthermore, without such an explicit label it is more difficult to *decide if an artefact is adequate* for the context in which it is applied. Contexts and the associated accountability are not created equal. Abstractions, critical system functions, high-stakes change management etc. might require a different, explicit level of attention than helper scripts or throwaway prototypes.

Apply such labels, for instance:

- In **source code:** a comment near the top of the file or next to the parts that deviate from the level at the top, `// A-Level: A2`
- In **Git commit messages:** a trailer on the last line, `A-Level: A1`
- In **Google Docs:** text at the beginning of the document or a [Google Drive label](https://support.google.com/drive/answer/13495216?hl=en&co=GENIE.Platform%3DDesktop)

|  | A0 | A1 | A2 | A3 |
|---|---|---|---|---|
| **Attention** | A human can represent it fully. | A human can represent it as if written by themselves. | A human can represent the reviewed parts. | A human can represent only the rules, constraints and context that led to the result. |
| **Audience** | Everyone. | Everyone. | Humans only for review. | Machines. |
| **Provenance** | A human wrote this artefact. | AI has written or modified minor parts. | A human has written or modified minor parts. | AI wrote this artefact. |
| **Suitability** | Thinking through problems and proposing solutions. | Critical abstractions or business logic. | Non-critical logic, boilerplate and low-risk artefacts. | Throwaway artefacts such as prototypes or spikes. |
