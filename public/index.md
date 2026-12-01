<!-- A-Level: A1 -->
# Attention Levels

When working with AI agents to produce artefacts, it is *critically important* to be explicit about the level of *human attention* that went into them.

Without such labels, humans have a hard time judging the level of *attention they should invest* in reading an artefact. Human writing takes a lot more time than reading, and heavy AI usage inverts this relationship: asking for hours of human attention for something that took minutes to create is not just a waste of resources; it is inappropriate.

Furthermore, without such an explicit label it is more difficult to *decide if an artefact is adequate* for the context in which it is applied. Contexts and the associated accountability are not created equal. Abstractions, critical system functions, high-stakes change management etc. might require a different, explicit level of attention than helper scripts or throwaway prototypes.

Apply such labels, for instance:

- In **source code:** a comment near the top of the file or next to the parts that deviate from the level at the top, `// A-Level: A2`
- In **Git commit messages:** a trailer on the last line, `A-Level: A1`
- In **Google Docs:** text at the beginning of the document or a [Google Drive label](https://support.google.com/drive/answer/13495216?hl=en&co=GENIE.Platform%3DDesktop)

## A0

A human wrote this artefact. AI might have helped as a reviewer.

Use this when thinking through problems and proposing solutions. Use this for human-to-human communication.

## A1

A human can represent this artefact as if they had written it. AI has written or modified minor parts.

Use this for critical abstractions or business logic. Use this for human-to-human communication.

## A2

AI wrote this artefact. A human reviewed it carefully.

Use this for non-critical logic, boilerplate and low-risk artefacts. Never use this for human-to-human communication.

## A3

AI wrote this artefact. A human might have reviewed it cursorily.

Use this for throwaway artefacts such as prototypes or spikes. Never use this for human-to-human communication.
