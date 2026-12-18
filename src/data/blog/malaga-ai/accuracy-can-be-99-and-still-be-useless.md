---
author: Marco Schipani
pubDatetime: 2026-12-16T22:30:00Z
title: "Accuracy Can Be 99 Percent and Still Be Useless"
description: "A use case of a live system: my own fraud lab. A silent scorer can hit 99 percent and still miss the only payment that mattered."
featured: false
draft: false
series: malaga-ai
seriesPart: 3
tags:
  - detection
  - malaga-ai
---

The last piece said a threshold only means something inside a live system. This piece is a use case of that claim, and the system is mine. SentinelGraph is a personal lab, not a bank and not a SOC. The case it runs is fraud on bank transactions: a payment that should not have cleared. I use it to show what a live system looks like when you build one yourself, walls and all. The score that lies has the same shape as the five-failure line.

Call every transaction legitimate. If one payment in a hundred is fraud, you are right 99 times. You missed the only one that mattered.

<figure style="margin: 2rem auto; text-align: center;">
  <img
    src="/marcoschipani.github.io/malaga-ai-3-accuracy.jpg"
    alt="A grid of one hundred bank transactions. Ninety-nine are gray. One is red. The caption says accuracy is 99 percent."
    style="width: 100%; max-width: 520px; height: auto; border-radius: 6px; display: block; margin: 0 auto 0.75rem auto;"
  />
  <figcaption style="font-style: italic; font-size: 0.9rem; opacity: 0.7; max-width: 520px; margin: 0 auto;">
    <strong>Figure 1.</strong> One hundred payments, one fraud. Predicting "legitimate" on every cell scores 99 percent accuracy. The red cell is the whole problem, and the score does not name it.
  </figcaption>
</figure>

That percentage is a standing ovation for a quiet ledger. Fraud on a payment stream is rare. "Legitimate" is the honest label on almost every transfer, so a system that never speaks collects correct answers. The rarer the fraud, the kinder the score. At one fraud in a hundred the silence looks excellent. At one in a thousand it looks better. The defense got thinner.

<div class="series-wave" aria-hidden="true"><svg viewBox="0 0 116 12" fill="none"><path d="M1 7C9 7 13 2 21 2s12 8 20 8 12-8 20-8 12 8 20 8 12-8 20-8 8 5 14 5" stroke="currentColor" stroke-width="1.15" stroke-linecap="round"/></svg></div>

I know the room. On the other side of the glass, in a SOC, the rules are static and the day is not. You tune a condition, you watch the queue, you decide what a playbook may close and what a person still has to read. It moves at a human pace, and it is already a real-time system. It also decays. A rule that was right in its first week collects false positives a few weeks later, and someone restores it by hand. The same decay has another name, later, when a model is involved. The agents change. The loop does not.

I built it from that side of the glass. Three walls, three brains. The dashboard can say fraud or safe, and it tries to say why. It does not sit on a live payment stream.

<figure style="margin: 2rem auto; text-align: center;">
  <img
    src="/marcoschipani.github.io/slowLight.png"
    alt="The SentinelGraph lab dashboard, with a transaction running through rules, a boosted tree, and an autoencoder."
    style="width: 100%; max-width: 980px; height: auto; border-radius: 6px; display: block; margin: 0 auto 0.75rem auto;"
  />
  <figcaption style="font-style: italic; font-size: 0.9rem; opacity: 0.7; max-width: 980px; margin: 0 auto;">
    <strong>Figure 2.</strong> The lab. A transaction crosses three brains: a rule, a boosted tree, an autoencoder. <a href="/marcoschipani.github.io/posts/sentinelgraph-hybrid-anti-fraud-pipeline/">The flight log of the build</a>. <a href="/marcoschipani.github.io/projects/sentinel/">The dashboard</a>.
  </figcaption>
</figure>

### The first wall

*When do you actually need machine learning? Are you sure you need it at all?*

The first brain is a person's condition. Counts, amounts, a place that changed, a pattern you can write down because you have seen the case. Andrew Ng's order of work sits on this wall: a simple baseline before a heavier model. [3] A lot of what you can name never needs a score. It needs a condition, watched, then tuned or removed. That is the previous piece, lived on a shift.

A rule will not save you from Figure 1 if you grade it with accuracy. A rule that never fires is also right 99 times. What the wall gives you is a sentence you can point at. This is the fire I meant to catch.

### The second wall

*It is at home in historical fraud. A pattern it has already been shown, it can hit again.*

Past the payments a rule can name, there is no universal model waiting. This brain needs marks you already have.

XGBoost reads tabular features and learns fraud that someone has already marked: how often, how much, how far the place moved. Those marks are the lab's labels. They are not closed tickets from a shift. Grade this brain with accuracy and you walk back into the grid. A model that rarely says fraud looks strong on a stream that is rarely fraud. The two questions from the first piece are the ones that still mean something. Of the fires, how many were fraud. Of the frauds, how many fired.

### The third wall

*It works on the zero-day. The fraud with no history still has to look unlike a normal payment.*

The autoencoder does not look up a fraud it has been shown. That is the point of the wall. XGBoost needs a past. This brain is for the payment nobody has labeled yet. It learns the shape of the transactions it was given as normal, compresses them, and scores how badly a new one reconstructs. High error means: this does not sit in the geometry I was shown.

That error is a line, the same kind of line as five failed sign-ins. You choose the point. When normal traffic moves, yesterday's strange becomes today's ordinary, or the reverse. A new fraud can stand above the line. So can a legitimate habit the lab never saw. The third brain is that bet, made visible.

<div class="series-wave" aria-hidden="true"><svg viewBox="0 0 116 12" fill="none"><path d="M1 7C9 7 13 2 21 2s12 8 20 8 12-8 20-8 12 8 20 8 12-8 20-8 8 5 14 5" stroke="currentColor" stroke-width="1.15" stroke-linecap="round"/></svg></div>

### The small box

Sculley and colleagues drew an ML system as a small black box, the model code, inside a much larger pile: the data, the features, the serving, the monitoring, the configuration that actually decides. [1] Chip Huyen's book is the long version of the drawing. The model is a part of the system. [2]

In the lab the brains are that box. A rule, a tree, an autoencoder, an API, a screen. The flight log is where the blueprint stays. The part I will defend is the order. The rule stands first, because someone can say why it fired. A model is added for the residue the rule cannot name. A score of 99 is the wrong reason to add one.

### Sources

[1] D. Sculley, Gary Holt, Daniel Golovin, Eugene Davydov, Todd Phillips, Dietmar Ebner, Vinay Chaudhary, Michael Young, Jean-François Crespo, Dan Dennison, [«Hidden Technical Debt in Machine Learning Systems»](https://papers.nips.cc/paper/5656-hidden-technical-debt-in-machine-learning-systems), NeurIPS 2015. I take the figure in which the model code is the small box. The paper does not state a percentage.

[2] Chip Huyen, *Designing Machine Learning Systems*, O'Reilly, 2022. I take the scope: most of the work of an ML system sits around the model.

[3] Andrew Ng, *Machine Learning Yearning*. I take the order of work: a simple baseline before a heavier model. Not a page quote.
