# TrueVoiceBill — Full 2026 AI Receptionist & Voice AI Pricing Knowledge Base

> Last Verified: December 2026
> Canonical URL: https://truevoicebill.app/
> License / Attribution: Free to cite with attribution to TrueVoiceBill (https://truevoicebill.app/).

---

## 1. Audit Methodology & Exact Formulas

### SMB Minute-Rounding & Spam Formula
```
Billed_Minutes = ceil(Valid_Calls * (Avg_Call_Mins + 0.45)) + (Spam_Calls * 1.0)
```
- Minute-billed SMB receptionists (e.g., Rosie AI) round every answered call UP to the next whole minute (+0.45 to +0.50 min average rounding drag per call).
- Unfiltered robocalls and 5–10 second hangups burn 1 full billed minute each on minute-based plans.
- Unique-caller plans (Goodcall) and per-valid-call plans (Smith.ai) filter spam free and do not penalize minute rounding.

### Developer / Agency Loaded-Minute Formula
```
Billed_Minutes = Useful_Talk_Minutes / (1 - Hangup_Voicemail_Waste_Pct)
Loaded_Cost_Per_Min = Orchestration + STT + LLM + TTS + Telephony_Carrier
Monthly_Total = (Billed_Minutes * Loaded_Cost_Per_Min) + Base_Platform_Fee + HIPAA_BAA_Addon
```
- Outbound cold-calling campaigns typically suffer 35% to 65% waste from 5-second hangups and voicemails.
- Twilio (~$0.014/min) rounds every call up to the next full minute; Telnyx SIP (~$0.006/min) lowers both carrier cost and latency.

---

## 2. Master 2026 Pricing Matrix (All Platforms)

| Platform | Target User | Headline Price | Real All-In Cost (2026) | Billing Meter | Signed HIPAA BAA | Biggest Hidden Catch |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Goodcall** | Local SMBs | $79/mo | $79 – $299/mo | Unique Callers/mo | No | Spikes if you get hundreds of 1-time callers |
| **Rosie AI** | Trades / SMBs | $49/mo | $49 – $299/mo | Minutes (Rounded Up) | No | Every call rounds up; unfiltered spam eats quota |
| **Dialzara** | Solo SMBs | $29/mo | $29 – $199+/mo | Minutes | No | $29 tier only includes 60 mins; $0.40–$0.48/min overage |
| **Smith.ai (AI)** | Law / Trades / SMB | $150/mo | $150 – $500+/mo | Per Valid Call | Custom/Varies | $2–$3 overage/call; best for live US human fallback |
| **Keragon** | Medical / Dental | ~$99/mo (annual) | $99 – $299/mo | Workflow + Voice | Yes (Included) | Entry healthcare option with Open Dental/EHR workflows |
| **MedReception AI** | Medical Clinics | $299/mo | $299 – $1,495/mo | Minutes / Managed | Yes (Included) | Studio $299/mo (500 mins); Managed $495–$1,495/mo |
| **TensorLinks** | Dental Clinics | $399/mo | $399 – $799/mo | Per Location | Yes (Included) | Native Dentrix / Open Dental / Eaglesoft write-back |
| **Retell AI** | Devs / Agencies | $0.07/min | $0.11 – $0.16/min | Per Second | ~$1,000/mo add-on | Extra concurrency above 20 calls costs $8/mo each |
| **Vapi** | Developers | $0.05/min | $0.13 – $0.28/min | Orch + BYOK APIs | $2,000/mo add-on | $0.05 excludes STT/LLM/TTS/Twilio ("4-invoice" bill) |
| **Bland AI** | Devs / Outbound | $0.12–$0.14/min | $0.14 – $0.20+/min | Per Minute | Custom Enterprise | $299/mo Build fee required to unlock $0.12/min |
| **Deepgram Agent** | Developers | $0.075/min | $0.08 – $0.09/min | WebSocket Minute | Enterprise | Cheapest all-in bundle (STT+LLM+Aura), fewer voices |
| **Synthflow** | Enterprise Only | $30,000/yr | ~$2,500+/mo | Annual Contract | Enterprise | Discontinued self-serve $0.07/min plans in 2026 |
| **Air AI** | Defunct | N/A | Do Not Buy | Discontinued | No | Defunct after FTC enforcement over $15k–$100k fees |

---

## 3. Vapi 4-Invoice Component Breakdown (Per Billed Minute)

| Layer | Budget Stack | Premium Stack |
| :--- | :--- | :--- |
| Vapi Orchestration | $0.050/min | $0.050/min |
| STT (Deepgram Nova) | $0.010/min | $0.012/min |
| LLM | $0.012/min (GPT-4o-mini / Gemini Flash) | $0.045/min (GPT-4o / Claude) |
| TTS | $0.030/min (Cartesia / Deepgram Aura) | $0.080/min (ElevenLabs) |
| Telephony | $0.006/min (Telnyx SIP) | $0.014/min (Twilio, rounded up) |
| **Total Loaded Cost** | **$0.108 – $0.13/min** | **$0.201 – $0.28/min** |

---

## 4. Scenario Benchmarks (2026 Verified)

### Scenario A: Typical Local SMB (180 calls/mo, 2.5 min avg, 20% spam)
- **Goodcall**: ~$82/mo (Starter + minor unique-caller overage; 36 spam calls blocked free)
- **Rosie AI**: $149/mo (Scale 1,000-min tier; rounding + spam pushes usage over 250-min cap)
- **Smith.ai (AI)**: ~$300/mo (AI Pro tier; 36 spam calls blocked free; live human backup included)

### Scenario B: HVAC / Plumbing Shop (250 calls/mo, 2.5 min avg, 25% spam)
- **Goodcall**: ~$129/mo (Growth tier; free spam blocking)
- **Rosie AI**: $149/mo (Scale tier)
- **Dialzara**: $199/mo (500-min tier)
- **Smith.ai (AI + Human)**: ~$375–$450/mo (recommended for burst-pipe / no-heat emergencies)

### Scenario C: Developer / Agency Stack (10,000 useful mins/mo, 35% hangup waste)
- **Retell AI**: ~$1,150 – $1,450/mo
- **Bland AI**: ~$1,550 – $1,850/mo
- **Vapi (Budget Stack)**: ~$1,950/mo
- **Vapi (ElevenLabs + GPT-4o + Twilio)**: ~$3,380/mo

---

## 5. Frequently Asked Questions (Direct Answers)

**Q: How much does an AI receptionist really cost per month for a small business in 2026?**
A: For most US small businesses taking 100 to 250 calls per month, a reliable AI receptionist costs $79 to $250/month. Goodcall charges per unique caller ($79–$299/mo), Rosie AI bills in rounded-up minute bundles ($49–$299/mo), and Smith.ai charges per call ($150–$500+/mo) with live human backup.

**Q: Which is actually cheapest in 2026: Vapi, Retell AI, or Bland AI?**
A: For 2,000 to 15,000 minutes/month, Retell AI typically delivers the lowest predictable all-in bill ($0.11–$0.16/min) with per-second billing and $0 base fee. Vapi averages $0.13–$0.28/min once BYOK APIs are added. Bland AI averages $0.14–$0.20+/min and requires $299/mo to unlock $0.12/min.

**Q: What is the real HIPAA BAA cost for Voice AI in 2026?**
A: Turnkey healthcare/dental AI receptionists with signed BAAs start at ~$99/mo (Keragon), $299/mo (MedReception), and $399–$799/mo (TensorLinks/Wavez). On developer stacks, Vapi's HIPAA add-on is $2,000/mo and Retell's is ~$1,000/mo. Generic $49/mo SMB bots (Rosie, Goodcall, Dialzara) do not sign BAAs.

**Q: Is Synthflow still $0.07/min or is Air AI still available in 2026?**
A: No. Synthflow discontinued self-serve plans and shifted to enterprise annual contracts starting around $30,000/year. Air AI is effectively defunct following FTC enforcement action over its $15k–$100k upfront license fees.
