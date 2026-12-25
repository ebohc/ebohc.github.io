# Why it's built this way

GRC Workbench is a working demo of how I run a compliance program. The company in it, Northfen Components, is made up. So are its people, answers and risks.

## The problem I picked

A small manufacturer wants defence work, and a big customer has asked for ISO 27001. It has one IT person and no compliance team. It needs to know three things: where it stands, what to fix first, and what to tell the board.

## Why these three frameworks

- **ISO 27001:2022** is what customers ask for by name. It covers how security is managed, as well as the controls.
- **NIST CSF 2.0** is the easiest one to explain to a board. It is free, and its six functions follow the life of an incident.
- **CPCSC Level 1** is new. Canadian defence suppliers will need it, and I found little plain-language help for it.

They overlap a lot. That is the point. One access review can count toward all three, so the summary puts the gaps that touch the most frameworks first.

## How scoring works

- **Ready** means the answer is yes and there is current proof. A yes without proof shows as "Needs proof".
- **Partly** never rounds up. It shows as "In progress".
- **No** is a gap, whatever else is true in that area.
- **Doesn't apply** needs a written reason. With one, it leaves the total. Without one, it stays open.
- **Proof goes out of date.** When its review date passes, the question stops being ready.
- **Proof is linked to a section, not to each question.** That keeps the demo short. An auditor would ask for more.
- **There is no overall percentage across frameworks.** Adding ISO 27001 to CPCSC gives a number nobody can act on.

Risks are scored as likelihood times impact, from 1 to 25. The limit is 12. A risk at or above it needs a plan, an owner and a date. The score drops only when the work is done, not when it is planned.

## What I left out, and why

- **CMMC Level 2 and NIST RMF.** CMMC Level 2 alone has 110 requirements. I would rather show three frameworks that work than five with thin spots.
- **PCI DSS, SOC 2 and privacy laws.** This company doesn't need them for the problem above.
- **Logins and saved data.** It runs in your browser. Nothing you type is sent anywhere, and it resets when you reload.
- **Automatic evidence collection.** A real program should pull proof from its systems. A demo can't do that honestly.
- **The official ISO text.** It is copyrighted. The questions are written in plain words, with clause and control numbers so you can check them against the standard.

## What this isn't

It isn't legal advice, a certification or an official assessment tool. The questions are my reading of each framework. An auditor would go deeper.

## How I built it

I decided what it should do, how it scores and what each screen has to answer. I built it with AI help, and I tested it myself. I treat AI the way I would ask a company to: a person owns the decisions and checks the work.
