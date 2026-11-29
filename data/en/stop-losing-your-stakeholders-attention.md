---
title: "Stop losing your stakeholders’ attention"
excerpt: "What I learned from pitching, and why explaining what changed for the business is part of doing technical work well."
date: "2026-11-28T00:00:00.000Z"
translationOf: "stakeholders-detalles-de-implementacion"
cover:
  src: "stakeholders-detalles-de-implementacion/microfono-en-podio.jpg"
  alt: "A microphone on a podium in front of blurred stage lights"
---

A while back, I gave a presentation to my teammates about ways to communicate more proactively with our stakeholders. One of the things I told them was this:

> A stakeholder tunes out as soon as I start talking about the change to the *stored procedure* in the backup database, the *backup* itself, and so on. Those words sound like they say a lot, but in the end they say nothing. What changed for the person using the system or for the business?

## What I learned from pitching

Before I dove into programming, I liked going to events like Startup Weekend and to hackathons. The pitches had a time limit. Sometimes it was five minutes. In that time, you had to explain your idea and why it was worth voting for.

At the Startup Weekend I took part in, someone recommended [Guy Kawasaki’s 10/20/30 rule](https://guykawasaki.com/the_102030_rule/): ten slides, twenty minutes, and a font size of at least thirty points. What I learned from those pitches has helped me enormously when presenting ideas to directors, managers, and other people outside tech.

## A language we can share

In programming, there’s a concept a lot of people refer to: [Eric Evans’s *Domain-Driven Design*](https://www.domainlanguage.com/ddd/reference/). We cite it a lot, but I don’t always see us put it into practice. One of its ideas is a *ubiquitous language*: the people who build the software and the people who know the business use the same words to talk about how that business works. What matters isn’t that every word is simple. It’s that the words mean the same thing to both sides.

![Two people use “paid” to mean either payment authorized or money received. At the board, they distinguish between the two.](/images/stakeholders-detalles-de-implementacion/shared-language.png)

We talk in abstractions a lot in tech. Sometimes an analogy is enough to explain something. I think of science communicators and Schrödinger’s cat. We can follow the story of the cat without knowing how to do the math behind quantum mechanics. The cat is part of a thought experiment. It isn’t a literal description of how the world works. It gives someone who doesn’t work in physics a way into the conversation.

## When technical detail becomes an excuse

Sometimes something really is hard. And sometimes we make the explanation complicated so nobody asks why we did a bad job. (Before AI, we even had an explanation for why we didn’t write tests. Now there seem to be tests for everything.)

That’s also how we teach our stakeholders bad habits. We give them a technical explanation for why something couldn’t be done, and it becomes an excuse they use in their day-to-day work. I’ve heard plenty of those excuses passed from one stakeholder to another until they reach leadership. Years later, I hear a director say that two systems are incompatible or that one of them can’t do a certain thing.

Then I go look at the work and find the exact opposite of what I was told:

> The systems could work together. The implementation was botched.

The person who did the work, whether through inexperience or lack of ability, didn’t know how to do it right and gave the stakeholder an excuse. Years later, people are still making decisions based on that same excuse as though it were a limitation of the system.

## This happens outside programming, too

I talk about programming because it’s what I know best. But think about going to the doctor, a nutritionist, or an accountant and having them explain something in terms you have no reason to know. The explanation might be right, but you leave without knowing what it means for you or what to do next. That’s how someone can feel walking out of a software demo, too.

It isn’t always an excuse. Sometimes, as a professional, you get so used to talking a certain way that you stop noticing which part of your explanation isn’t clear. That’s why I think we can learn a little from science communicators. Use words the other person knows, an analogy when it helps, and technical detail when it’s actually needed.

That’s the difference, for me, between knowing how to do technical work and doing it as a professional. Knowing how you did it is part of your craft. It’s also part of your job to tell someone in a different line of work what changed, why it matters to them, or what decision they need to make.

In your next demo, try starting with what changed for the person using the system. If someone asks how you implemented it, then tell them about the *stored procedure*.

*Cover photo: [A S M Jobaer, Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Gooseneck_microphone_on_podium_with_stage_bokeh_lights_01.jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Resized and cropped for the cover.*

*Illustration: English lettering adapted from the Spanish original with Codex image generation.*
