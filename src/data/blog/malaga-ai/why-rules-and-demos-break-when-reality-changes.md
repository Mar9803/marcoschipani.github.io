---
author: Marco Schipani
pubDatetime: 2026-12-16T21:00:00Z
title: "Why Rules and Demos Break When Reality Changes"
description: "Life on a SOC shift: a threshold, a person who has to decide, and why the rule and the demo break when the day moves."
featured: false
draft: false
series: malaga-ai
seriesPart: 1
tags:
  - detection
  - malaga-ai
---

A shift in a SOC is a person, a screen, and a threshold. An alert fires. Someone decides what it is worth. The rule was written for a day that has already moved, and the demo that blessed it was scored on a quieter file. This piece is that job. The focus stays on one question: why the rule and the demo break.

<div class="series-wave" aria-hidden="true"><svg viewBox="0 0 116 12" fill="none"><path d="M1 7C9 7 13 2 21 2s12 8 20 8 12-8 20-8 12 8 20 8 12-8 20-8 8 5 14 5" stroke="currentColor" stroke-width="1.15" stroke-linecap="round"/></svg></div>

Five failed sign-ins in five minutes. The query is short.

```text
SigninLogs
| where ResultType != "0"
| summarize Failed = count() by UserPrincipalName,
    bin(TimeGenerated, 5m)
| where Failed >= 5
```

`ResultType` 0 is a success. Anything else counts as a failure. Five of them, same person, same window, and the rule fires. I write this pattern in KQL, on Defender or Sentinel, or in SPL, on Splunk. The table and the index change with the product. The bet does not.

The bet has three parts. A failure still means what it meant when the number was chosen. The attacker is louder than five. Everyone else is quieter. The count is about one account.

<figure style="margin: 2rem auto; text-align: center;">
  <img
    src="/marcoschipani.github.io/malaga-ai-1-threshold.svg"
    alt="Three panels with the same threshold at five failed sign-ins. First, one attack crosses the line. Second, many benign accounts cross it. Third, the attack stays at four, under the line."
    style="width: 100%; max-width: 980px; height: auto; border-radius: 6px; display: block; margin: 0 auto 0.75rem auto;"
  />
  <figcaption style="font-style: italic; font-size: 0.9rem; opacity: 0.7; max-width: 980px; margin: 0 auto;">
    <strong>Figure 1.</strong> The line stays at five. In the first panel the attack crosses it and the noise does not. In the second, a password reset carries the office over the line. In the third the attack stops at four, spread across accounts, and the query comes back empty.
  </figcaption>
</figure>

On shift I see both. Real attacks, and false positives that come from keeping a static rule alive inside a system that moves. The logs in the figure are built. I can't take the real ones out of work. The threshold is the kind I actually ship.

### When five is the right number

One account fails twelve times. The rest fail once or twice, then get in. The rule returns that one account. Of the alerts, the attack is the alert. Of the attacks in this picture, the rule caught it. The reading takes a minute: same host, no successful sign-in after, the rhythm of a password list.

A demo of the same rule, replayed on a file from a quiet week, passes for the same reason. The file still obeys the bet.

### When the office moves

In the second panel the office expires passwords at 09:00. A lot of people fail, often from one address, and then succeed. The query has not changed. It is still five failures in five minutes. It now fires on the office.

Of the alerts, almost none are the attack. The attack may be in there. At eleven failures it has the same height as a person who mistyped a new password. The count does not say that the source address is shared. It does not say that an email went out at 08:55. A person reads that, or the alert is noise.

Accuracy stays high through this. Most sign-ins succeed and never reach the rule. A score over every row will congratulate you while the queue fills up.

### When the attacker stays at four

The same line. A different behavior. Four passwords on one account, then the next account, then the next. No account reaches five. The query returns nothing. Of the attacks, none crossed.

A demo misses this when the test file is last month's brute force, the loud kind. The demo still has its old score. The behavior it was scored on has left.

A port scan breaks the same way when the frozen number is "how many ports". A beacon breaks when the frozen number is "how often". Different signals. The bet is the same: the number you wrote down still means what it meant.

<div class="series-wave" aria-hidden="true"><svg viewBox="0 0 116 12" fill="none"><path d="M1 7C9 7 13 2 21 2s12 8 20 8 12-8 20-8 12 8 20 8 12-8 20-8 8 5 14 5" stroke="currentColor" stroke-width="1.15" stroke-linecap="round"/></svg></div>

### One level up

A model that learned "many failures means risk" from last quarter carries the same three assumptions. The rate of failures can move, and then most of what scores high is benign. The window can hide someone who stays under the line, or who spreads the attempts. An evaluation run on the month when five was the right number will not announce that the month changed.

The names I am studying for this are base rate, concept drift, and an eval that stays frozen. I have not trained that model on a live decision. I have watched the rule do it.

Before I trust the same five next month I want three counts from the rule itself. How often it fires. How many of those fires I still call an attack after reading them. How long the reading takes. What that time costs is the next piece.
