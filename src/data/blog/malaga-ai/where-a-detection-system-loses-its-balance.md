---
author: Marco Schipani
pubDatetime: 2026-12-16T22:30:00Z
title: "Where a Detection System Loses Its Balance"
description: "A threshold is not an object on a shelf. It lives in a system that deteriorates, runs in real time, and is worth only as much as its design."
featured: false
draft: false
series: malaga-ai
seriesPart: 2
tags:
  - detection
  - malaga-ai
---

At school, an expression is a string of operations. Two x plus one. You simplify it, you move a term, and it can feel like a game with no object. Later the same expression becomes a function. It acquires a domain, a graph, a life. The algebra was never useless. It was waiting for a system to live inside.

<figure style="margin: 2rem auto; text-align: center;">
  <img
    src="/marcoschipani.github.io/malaga-ai-2-expression.jpg"
    alt="A person stands before a colored surface on a grid. Puzzle pieces around it name a domain, a gradient, and the places the surface can break."
    style="width: 100%; max-width: 980px; height: auto; border-radius: 6px; display: block; margin: 0 auto 0.75rem auto;"
  />
  <figcaption style="font-style: italic; font-size: 0.9rem; opacity: 0.7; max-width: 980px; margin: 0 auto;">
    <strong>Figure 1.</strong> The string has a surface now. A domain is one of the pieces. The others only exist once the expression lives in a system.
  </figcaption>
</figure>

The five-failure line from the last piece is that expression. A threshold, a precision, a count of alerts: none of them is an object you can leave on a shelf. They live inside a system. Live in both senses. Living, because it deteriorates and someone has to maintain it. Live, because the decision is made while the traffic is still arriving.

Design is what separates the two endings. These systems are data-centric. The data moves, the base rate moves, the attacker moves. A design that expects the movement can stay precise for a long time. A pile of rules, models, and playbooks with no design for the movement is only a pile of software. Done well, the same pile is a living system. Done carelessly, it only looks like one.

<div class="series-wave" aria-hidden="true"><svg viewBox="0 0 116 12" fill="none"><path d="M1 7C9 7 13 2 21 2s12 8 20 8 12-8 20-8 12 8 20 8 12-8 20-8 8 5 14 5" stroke="currentColor" stroke-width="1.15" stroke-linecap="round"/></svg></div>

A rule that fires is not yet a defense. Someone still has to decide what the fire is worth, and how fast.

In 2017 Uber wrote down the fraud system that made that decision. It is called [Mastermind](https://www.uber.com/us/en/blog/mastermind/), and it is a rules engine. Models sit inside it. They do not sign the action. I wrote about the cascade elsewhere. This piece is the part that comes after the rule is in: three places where the balance breaks, in operations. [1]

<figure style="margin: 2rem auto; text-align: center;">
  <img
    src="/marcoschipani.github.io/malaga-ai-2-balance.jpg"
    alt="Three panels. Evaluate only logs the fire. A queue makes the real alert wait. A playbook closes alerts, including a real one, without a second look."
    style="width: 100%; max-width: 980px; height: auto; border-radius: 6px; display: block; margin: 0 auto 0.75rem auto;"
  />
  <figcaption style="font-style: italic; font-size: 0.9rem; opacity: 0.7; max-width: 980px; margin: 0 auto;">
    <strong>Figure 2.</strong> The same fire, three prices. In Evaluate nothing is blocked. In the queue the real alert waits behind the false ones. In the playbook the close is automatic, and it does not know which dot was red.
  </figcaption>
</figure>

### The rule ages

A new Uber rule was born in Evaluate. It ran on live traffic, wrote a log, and did not touch the user. An analyst looked at how often it fired, and, in their words, how it behaved in general. Then it was moved to Active. [1]

That is the path I work on. You write the condition. You watch it. The traffic, the company, or the attacker moves. You tune the condition or you turn it off.

Uber's post is plain about how long the quiet period lasts. Most rules stayed effective for a few weeks. Then the people committing fraud adapted, and the rule collected more false positives. What they asked for, and did not have in 2017, was an automatic measure of that decay, plus a human review queue when confidence in the rule was not enough. [1]

The first balance is there. Leave the rule in Evaluate and you are slow. Move it to Active and you accept that in a few weeks the fire will mean something else.

### The queue

The second price is the person who has to read the fire.

Uber's missing piece was that queue: a human looks when the rule is not sure. Stripe, in the Radar guide, puts the same gesture next to block and allow. Send a payment to a person instead of blocking it, and you raise precision without giving up recall. Send it to a person instead of letting it through, and you raise recall without giving up precision. The cost they name is the reviewer's time. [2]

On shift I see the same exchange with worse manners. The true alert does not arrive alone. It sits behind false positives from a rule that is still technically correct. Reading left to right, the red one waits. The previous piece was that wait, counted in time. Here it is one of three, because a detection system can lose its balance somewhere else and look fine in the queue.

### The playbook

The third price is automation. I write SOAR playbooks for the SOC: pipelines that enrich an alert, ask another system, and in some cases close it. The playbook does not re-decide the rule. It trusts the fire and spends less of a person.

That is useful on a rule that is still in its first weeks. It is a different machine once the rule has started to age. Evaluate would have logged the fire. The queue would have left the red dot for a person. The playbook closes it. A false positive no longer waits. It leaves the shift, and nobody opens it again. If the red one is in that batch, it leaves too.

I am not describing a model-training pipeline. I have not put one in production. I am describing the automation in front of a rule I can change the same day, pointed at a rule that may already be wrong.

<div class="series-wave" aria-hidden="true"><svg viewBox="0 0 116 12" fill="none"><path d="M1 7C9 7 13 2 21 2s12 8 20 8 12-8 20-8 12 8 20 8 12-8 20-8 8 5 14 5" stroke="currentColor" stroke-width="1.15" stroke-linecap="round"/></svg></div>

### What the balance keeps moving

Each fix spends something else. More time in Evaluate, and the rule acts later. A longer queue, and the person is the cost. A faster playbook, and you spend the chance to look a second time. Uber, in 2017, could already see the first two. The third is what a SOC adds when the ticket volume arrives.

The next piece is the temptation that follows a score. A system can be right 99 times out of 100 and still miss the only case that mattered.

### Sources

[1] Yifu Diao, Isabel Geracioti, [«Mastermind: Using Uber Engineering to Combat Fraud in Real Time»](https://www.uber.com/us/en/blog/mastermind/), Uber Engineering, 8 March 2017. I take Evaluate, Active, the weeks before a rule collects more false positives, and the request for an automatic effectiveness check plus a human review queue. The cascade itself is a different piece.

[2] Stripe, [«A primer on machine learning for fraud protection»](https://stripe.com/guides/primer-on-machine-learning-for-fraud-protection). I take only the manual-review gesture and the fact that its cost is reviewer time.
