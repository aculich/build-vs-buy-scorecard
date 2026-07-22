# Scorecard — Legal / service-delivery ops (as of 2026-07)

Illustrative worked example — not a financial audit.

## Meta

| Field | Value |
|-------|-------|
| **asOf** | 2026-07 |
| **persona** | Tech company with eng talent; legal/ops is not the product |
| **problem** | Reliable legal / service-delivery workflows with SLAs, security, and someone to call when it breaks |
| **audience** | team |
| **workflowKind** | core |
| **score** | −4 |
| **verdict** | Buy |

![Scorecard as of 2026-07](media/scorecard-2026-07.png)

## Criteria

### 1. Start with the job

- **lean:** buy
- **notes:** Still not the company’s product. AI makes building *possible*, not strategically wise for this domain.

### 2. Compare the real monthly cost

- **lean:** buy
- **notes:** Two fully-loaded engineers ~$330k/yr labor alone before maintenance; 3-year TCO approaches ~$1M in the V4 Final framing. “Vibe coded” does not erase that.

### 3. Check the product gap

- **lean:** neutral
- **notes:** You *could* prototype closer to need with AI. Domain edge cases, compliance, and integrations still favor vendors for production.

### 4. Look at time to value

- **lean:** neutral
- **notes:** Prototypes are faster in 2026. Production-hard legal ops with security and support is still slow — and abandoned internal builds are a real failure mode.

### 5. Factor in scale

- **lean:** buy
- **notes:** Team + continuity: internal tools lack vendor SLAs; priority thrash kills DIY projects.

### 6. Assess control vs. convenience

- **lean:** buy
- **notes:** Convenience, reliability, and maintenance still outweigh control for non-core service delivery.

### 7. Check roadmap risk

- **lean:** buy
- **notes:** Specialized vendors keep shipping. Credible DIY threat may change *renewal negotiation*, but operating without a vendor is still costly.

### 8. Use a simple decision test

- **lean:** buy
- **notes:** Still affordable vs true TCO, close enough for the job, vendor improves. Maintenance and support burden keep this Buy.

## What changed vs the other era

Vs [scorecard-2021-07.md](scorecard-2021-07.md): score softens (−7 → −4) as TTV/gap move toward neutral — AI makes DIY *feel* closer — but **verdict stays Buy**. Contrast with scenarios 01–02 where thin UI wrappers flip to Build.

## Sources

- [V4 Final — Buy or Build? The Economics of AI](https://www.v4final.com/blog/buy-v-build)
- [Retool — Build vs buy / build with AI](https://retool.com/blog/build-vs-buy-guide-for-internal-tools)
- [The SaaS CFO — SaaSpocalypse](https://www.thesaascfo.com/the-saaspocalypse-ai-agents-vibe-coding-and-the-changing-economics-of-saas)
- [Apptunix — 2026 CTO build vs buy guide](https://www.apptunix.com/blog/cto-guide-to-build-vs-buy-internal-tools)
