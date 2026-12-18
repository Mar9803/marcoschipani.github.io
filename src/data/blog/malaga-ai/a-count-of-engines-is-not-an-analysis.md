---
author: Marco Schipani
pubDatetime: 2026-12-18T07:00:00Z
title: "A Count of Engines Is Not an Analysis"
description: "The Málaga story starts. A count of antivirus engines is not an analysis. In April 2023 Code Insight began writing the paragraph anyway."
featured: false
draft: false
series: malaga-ai
seriesPart: 4
tags:
  - detection
  - malaga-ai
---

The first three pieces stay next to a system you can touch. A shift. The work of keeping it alive. A lab I built to be one. Here the series turns to a public story, written over two years around the Google Safety Engineering Center in Málaga. VirusTotal, Google, and later Mandiant. The question does not change. A number looks like a decision. It is not.

You have a file. You want to know if it is dangerous. You do not open it. You send it to a place where many companies look at it for you, and you count how many of them raise a hand.

That place is VirusTotal. A **malware** is a program built to do harm: steal, lock, spy, spread. An **engine** is one company's detector, its own program for saying yes or no about a file. VirusTotal runs a file past dozens of those engines. A **detection** here is not a story. It is a hand in the air. "Four out of seventy" means four hands.

A **false positive** is a hand raised for a file that is fine. A **false negative** is a dangerous file that gets no hands at all. The count can be loud and wrong, or silent and wrong. The count does not say what the file does.

<div class="series-wave" aria-hidden="true"><svg viewBox="0 0 116 12" fill="none"><path d="M1 7C9 7 13 2 21 2s12 8 20 8 12-8 20-8 12 8 20 8 12-8 20-8 8 5 14 5" stroke="currentColor" stroke-width="1.15" stroke-linecap="round"/></svg></div>

### The story

The affair is short, and it has a door at the end.

<figure style="margin: 2rem auto; text-align: center;">
  <div class="series-timeline" role="img" aria-label="A timeline. A vote by many engines. On 24 April 2023, VirusTotal and Google, Code Insight for scripts. Then an open stop: a whole program does not fit.">
    <ol>
      <li>
        <span class="series-node series-node-vote" aria-hidden="true">n</span>
        <strong>The vote</strong>
        <span>many engines</span>
        <span>one fraction</span>
      </li>
      <li>
        <span class="series-marks">
          <img src="/marcoschipani.github.io/malaga-ai-mark-vt.png" alt="VirusTotal" />
          <img src="/marcoschipani.github.io/malaga-ai-mark-google.png" alt="Google" />
        </span>
        <strong>24 Apr 2023</strong>
        <span>Code Insight</span>
        <span>scripts, not programs</span>
      </li>
      <li>
        <span class="series-node series-node-open" aria-hidden="true"></span>
        <strong>The door</strong>
        <span>a whole program</span>
        <span>does not fit</span>
      </li>
    </ol>
    <p class="series-timeline-note">The badge is VirusTotal. The G is Google. The open circle is the next piece.</p>
  </div>
  <figcaption style="font-style: italic; font-size: 0.9rem; opacity: 0.7; max-width: 980px; margin: 0.75rem auto 0;">
    <strong>Figure 1.</strong> First a vote. Then, on 24 April 2023, a written description of a script. The open circle is a whole program: it did not fit in the model yet.
  </figcaption>
</figure>

For years the public face of a file on VirusTotal was the fraction. People treated a high fraction as danger and a zero as clean. Both habits fail, and VirusTotal already had the examples before any model wrote a paragraph.

On 24 April 2023, at the RSA conference, VirusTotal turned on Code Insight. Google supplied the model, Sec-PaLM, through a setup they called Security AI Workbench. Code Insight did not add another hand. It wrote a short explanation, in ordinary language, of what the code seemed to be doing. At the start it did this for a slice of PowerShell files, not for every upload, and not for files that were huge or almost a copy of one it had already read. [1]

The same post walks through three real files.

One was flagged by three engines, with names that say "password stealer" and little else. Code Insight wrote what the script was up to.

One was flagged by no engine. Code Insight described a script built to take credentials. A silent vote, and a paragraph that said the opposite.

<figure style="margin: 2rem auto; text-align: center;">
  <img
    src="/marcoschipani.github.io/malaga-ai-4-zero-engines.png"
    alt="VirusTotal detection page for important.ps1. The score is 0 out of 59. Code Insight says the script steals Gmail credentials."
    style="width: 100%; max-width: 980px; height: auto; border-radius: 6px; display: block; margin: 0 auto 0.75rem auto;"
  />
  <figcaption style="font-style: italic; font-size: 0.9rem; opacity: 0.7; max-width: 980px; margin: 0 auto;">
    <strong>Figure 2.</strong> No engine raised a hand. The paragraph still says the script takes credentials. Screenshot from VirusTotal, <a href="https://blog.virustotal.com/2023/04/introducing-virustotal-code-insight.html">Introducing VirusTotal Code Insight</a>, 24 April 2023.
  </figcaption>
</figure>

One was flagged by nine engines as a trojan. Code Insight said it was a script that installs the Postman command line. Nine hands, a harmless installer.

<div class="series-wave" aria-hidden="true"><svg viewBox="0 0 116 12" fill="none"><path d="M1 7C9 7 13 2 21 2s12 8 20 8 12-8 20-8 12 8 20 8 12-8 20-8 8 5 14 5" stroke="currentColor" stroke-width="1.15" stroke-linecap="round"/></svg></div>

### The solution

The solution, in 2023, was a change of object. The engine vote stays on the page. Next to it, a model reads the text of the script and returns a description. VirusTotal is explicit that the model does not look at the other engines, and does not look at the metadata. It has the code, and nothing else. [1]

That is why the three files matter, read as detection and not as a launch. Three hands and a vague name are not an analysis. Zero hands are not a clean file. Nine hands are not proof. The paragraph can correct the count in both directions. It can also be wrong. The post says the model's judgment varies, that errors happen, and that attackers will learn to evade this new reader. The line they leave you with is operational: an analyst still has to stand over the paragraph and read it together with the rest of the case. [1]

A written description is an alert with sentences. Someone has to decide whether to trust it, the same way someone has to decide whether a rule's fire is worth the queue. Code Insight, in that first version, was an assistant for scripts. A whole program, taken apart into code, was larger than the window the model could read. The assistant stopped at the door. The next piece is what happens when the window gets big enough to walk through it.

### Sources

[1] VirusTotal, [«Introducing VirusTotal Code Insight»](https://blog.virustotal.com/2023/04/introducing-virustotal-code-insight.html), 24 April 2023. I take the scope, PowerShell and the exclusions, the independence from antivirus results, the three examples, and the warning that an analyst still has to oversee the output.
