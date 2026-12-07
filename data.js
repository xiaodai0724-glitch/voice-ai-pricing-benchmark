/**
 * TrueVoiceBill — Verified 2026 Pricing & Hidden-Fee Dataset
 * Last Verified: December 2026
 *
 * HOW TO MONETIZE:
 * Replace each `affiliateUrl` below with your own PartnerStack / Impact /
 * Rewardful / direct referral link once approved.
 */

window.VOICEBILL_DATA = {
  lastVerified: "December 2026",

  // =========================================================================
  // 1. SMALL BUSINESS AI RECEPTIONISTS (SMB Mode)
  // =========================================================================
  smbProviders: [
    {
      id: "goodcall",
      name: "Goodcall",
      tagline: "Flat tier by unique callers (no minute tracking)",
      billingUnit: "Per Unique Caller",
      category: "Pure AI",
      hipaaAvailable: false,
      hipaaNote: "Not built for HIPAA BAA clinics",
      spamFiltered: true,
      humanFallback: false,
      gotcha: "Counts unique customers/mo, not minutes — great if calls run long, pricier if you get hundreds of 1-time callers.",
      affiliateUrl: "https://www.goodcall.com/",
      ctaLabel: "Try Goodcall Free",
      calculate: ({ calls, avgMins, spamPct, uniqueRatio, needHipaa }) => {
        if (needHipaa) return { eligible: false, reason: "No self-serve HIPAA BAA" };
        const validCalls = Math.round(calls * (1 - spamPct / 100));
        const uniqueCallers = Math.max(1, Math.round(validCalls * uniqueRatio));
        let base = 79, plan = "Starter (100 unique)", overage = 0;
        if (uniqueCallers <= 100) {
          base = 79; plan = "Starter (up to 100 unique)";
        } else if (uniqueCallers <= 250) {
          const starterTotal = 79 + (uniqueCallers - 100) * 0.79;
          if (starterTotal < 129) {
            base = 79; overage = (uniqueCallers - 100) * 0.79; plan = "Starter + overage";
          } else {
            base = 129; plan = "Growth (up to 250 unique)";
          }
        } else if (uniqueCallers <= 500) {
          base = 299; plan = "Scale (up to 500 unique)";
        } else {
          base = 299; overage = (uniqueCallers - 500) * 0.50; plan = "Scale + overage";
        }
        return {
          eligible: true,
          plan,
          baseCost: base,
          overageCost: overage,
          wasteCost: 0, // Filters spam & ignores minute rounding
          hipaaCost: 0,
          total: base + overage,
          effectivePerValidCall: (base + overage) / Math.max(1, validCalls),
          breakdown: [
            `Plan: ${plan} ($${base.toFixed(0)})`,
            `Spam calls filtered: ~${calls - validCalls} calls ($0 billed)`,
            overage > 0 ? `Extra unique callers: +$${overage.toFixed(2)}` : `Within unique-caller allowance (${uniqueCallers} est.)`
          ]
        };
      }
    },
    {
      id: "rosie",
      name: "Rosie AI",
      tagline: "Popular SMB & trades receptionist (minute bundles)",
      billingUnit: "Per Minute (Rounded Up)",
      category: "Pure AI",
      hipaaAvailable: false,
      hipaaNote: "Standard plans do not include BAA",
      spamFiltered: false,
      humanFallback: false,
      gotcha: "Calls round UP to the nearest whole minute. Unfiltered spam & 10-second hangups each burn 1 full minute.",
      affiliateUrl: "https://heyrosie.com/?ref=owen4e",
      ctaLabel: "Start 7-Day Trial",
      calculate: ({ calls, avgMins, spamPct, needHipaa }) => {
        if (needHipaa) return { eligible: false, reason: "No self-serve HIPAA BAA" };
        const spamCalls = Math.round(calls * (spamPct / 100));
        const validCalls = calls - spamCalls;
        // Rounding up to nearest minute adds ~0.5 min per call on average
        const billedValidMins = Math.ceil(validCalls * (avgMins + 0.45));
        const billedSpamMins = spamCalls * 1; // Each spam/hangup burns 1 full rounded minute
        const totalMins = billedValidMins + billedSpamMins;

        let base = 49, included = 250, plan = "Professional (250 mins)", overageRate = 0.25;
        if (totalMins > 1000) {
          base = 299; included = 2000; plan = "Growth (2,000 mins)"; overageRate = 0.20;
        } else if (totalMins > 250) {
          base = 149; included = 1000; plan = "Scale (1,000 mins)"; overageRate = 0.22;
        }
        const extraMins = Math.max(0, totalMins - included);
        const overage = extraMins * overageRate;
        const total = base + overage;
        const wasteShare = totalMins > 0 ? (billedSpamMins + validCalls * 0.45) / totalMins : 0;
        const wasteCost = total * Math.min(0.6, wasteShare);

        return {
          eligible: true,
          plan,
          baseCost: base,
          overageCost: overage,
          wasteCost,
          hipaaCost: 0,
          total,
          effectivePerValidCall: total / Math.max(1, validCalls),
          breakdown: [
            `Plan: ${plan} ($${base})`,
            `Billed minutes (rounded up): ${totalMins} mins (${billedSpamMins} spam/hangup mins)`,
            extraMins > 0 ? `Overage (${extraMins} mins @ $${overageRate}): +$${overage.toFixed(2)}` : `Within ${included} min cap`
          ]
        };
      }
    },
    {
      id: "dialzara",
      name: "Dialzara",
      tagline: "Budget-friendly 24/7 AI answering for solo shops",
      billingUnit: "Per Minute",
      category: "Pure AI",
      hipaaAvailable: false,
      hipaaNote: "Not HIPAA BAA certified",
      spamFiltered: false,
      humanFallback: false,
      gotcha: "Low $29 entry tier only covers 60 minutes — busy shops quickly jump to Pro ($99) or Plus ($199).",
      affiliateUrl: "https://dialzara.com/",
      ctaLabel: "Check Dialzara",
      calculate: ({ calls, avgMins, spamPct, needHipaa }) => {
        if (needHipaa) return { eligible: false, reason: "No HIPAA BAA" };
        const spamCalls = Math.round(calls * (spamPct / 100));
        const validCalls = calls - spamCalls;
        const totalMins = Math.ceil(validCalls * avgMins + spamCalls * 0.5);

        let base = 29, included = 60, plan = "Business Lite (60 mins)", overageRate = 0.48;
        if (totalMins > 220) {
          base = 199; included = 500; plan = "Business Plus (500 mins)"; overageRate = 0.40;
        } else if (totalMins > 60) {
          base = 99; included = 220; plan = "Business Pro (220 mins)"; overageRate = 0.45;
        }
        const extraMins = Math.max(0, totalMins - included);
        const overage = extraMins * overageRate;
        const total = base + overage;
        const wasteCost = total * ((spamCalls * 0.5) / Math.max(1, totalMins));

        return {
          eligible: true,
          plan,
          baseCost: base,
          overageCost: overage,
          wasteCost,
          hipaaCost: 0,
          total,
          effectivePerValidCall: total / Math.max(1, validCalls),
          breakdown: [
            `Plan: ${plan} ($${base})`,
            `Estimated minutes: ${totalMins} mins`,
            extraMins > 0 ? `Overage (${extraMins} mins @ $${overageRate}): +$${overage.toFixed(2)}` : `Within ${included} min cap`
          ]
        };
      }
    },
    {
      id: "smith_ai",
      name: "Smith.ai (AI Receptionist)",
      tagline: "Per-call AI with seamless upgrade to live US humans",
      billingUnit: "Per Call",
      category: "AI + Human Backup",
      hipaaAvailable: true,
      hipaaNote: "HIPAA-friendly workflows & BAA available on business tiers",
      spamFiltered: true,
      humanFallback: true,
      gotcha: "Billed per call (~$2.50–$3/call overage). Great for long 10-min intakes; pricey for quick 30-sec questions.",
      affiliateUrl: "https://smith.ai/",
      ctaLabel: "Try Smith.ai",
      calculate: ({ calls, spamPct, needHipaa }) => {
        const validCalls = Math.max(1, Math.round(calls * (1 - spamPct / 100)));
        let base = 150, included = 75, plan = "AI Starter (75 calls)", overageRate = 2.50;
        if (validCalls > 150) {
          base = 500; included = 300; plan = "AI Growth (300 calls)"; overageRate = 2.00;
        } else if (validCalls > 75) {
          base = 300; included = 150; plan = "AI Pro (150 calls)"; overageRate = 2.25;
        }
        const extraCalls = Math.max(0, validCalls - included);
        const overage = extraCalls * overageRate;
        const total = base + overage;

        return {
          eligible: true,
          plan,
          baseCost: base,
          overageCost: overage,
          wasteCost: 0, // Spam calls blocked free
          hipaaCost: 0,
          total,
          effectivePerValidCall: total / validCalls,
          breakdown: [
            `Plan: ${plan} ($${base})`,
            `Valid calls billed: ${validCalls} (spam blocked free)`,
            extraCalls > 0 ? `Extra calls (${extraCalls} @ $${overageRate}): +$${overage.toFixed(2)}` : `Within ${included} call bundle`,
            needHipaa ? `HIPAA / live escalation ready` : `Optional live human backup available`
          ]
        };
      }
    },
    {
      id: "keragon_dental",
      name: "Keragon / MedReception (Healthcare AI)",
      tagline: "HIPAA-compliant clinic & dental PMS receptionist",
      billingUnit: "Flat + BAA Included",
      category: "HIPAA Clinic AI",
      hipaaAvailable: true,
      hipaaNote: "Signed HIPAA BAA included on all plans",
      spamFiltered: true,
      humanFallback: false,
      gotcha: "Generic $49 bots can't sign a HIPAA BAA or write into Open Dental / Dentrix — clinics need dedicated healthcare AI.",
      affiliateUrl: "https://www.keragon.com/",
      ctaLabel: "Compare Clinic Plans",
      calculate: ({ calls, avgMins, spamPct }) => {
        const validCalls = Math.max(1, Math.round(calls * (1 - spamPct / 100)));
        const totalMins = Math.ceil(validCalls * avgMins);
        let base = 299, included = 500, plan = "Clinic Studio (500 mins + BAA)", overageRate = 0.45;
        if (totalMins > 500) {
          base = 495; included = 1200; plan = "Managed Clinic (1,200 mins + BAA)"; overageRate = 0.35;
        }
        const extraMins = Math.max(0, totalMins - included);
        const overage = extraMins * overageRate;
        const total = base + overage;

        return {
          eligible: true,
          plan,
          baseCost: base,
          overageCost: overage,
          wasteCost: 0,
          hipaaCost: 0,
          total,
          effectivePerValidCall: total / validCalls,
          breakdown: [
            `Plan: ${plan} ($${base})`,
            `Includes signed HIPAA BAA & EHR/PMS sync`,
            extraMins > 0 ? `Extra minutes (${extraMins} @ $${overageRate}): +$${overage.toFixed(2)}` : `Within ${included} min bundle`
          ]
        };
      }
    }
  ],

  // =========================================================================
  // 2. DEVELOPER / AGENCY VOICE AI STACKS (Dev Mode)
  // =========================================================================
  devProviders: [
    {
      id: "retell",
      name: "Retell AI",
      tagline: "Lowest-friction PAYG voice orchestration (~550ms latency)",
      billingUnit: "Per Second (Bundled)",
      headlineRate: "$0.07/min",
      latency: "500–650ms",
      hipaaAddon: 1000, // Verified 2026: HIPAA compliance add-on/enterprise verification required for full BAA coverage
      gotcha: "Base $0.055/min + TTS ($0.015–$0.08) + LLM + telephony ($0.015). Extra concurrent lines above 20 cost $8/mo each.",
      affiliateUrl: "https://www.retellai.com/",
      ctaLabel: "Get $10 Free Credits",
      calculate: ({ mins, hangupWastePct, voiceTier, llmTier, carrier, needHipaa }) => {
        const billedMins = mins / (1 - hangupWastePct / 100);
        const wasteMins = billedMins - mins;
        const orchRate = 0.055;
        const ttsRate = voiceTier === "elevenlabs" ? 0.065 : 0.015;
        const llmRate = llmTier === "frontier" ? 0.045 : 0.008;
        const telRate = carrier === "telnyx" ? 0.006 : 0.015;
        const perMin = orchRate + ttsRate + llmRate + telRate;
        const usageCost = billedMins * perMin;
        const hipaaCost = needHipaa ? 1000 : 0;
        const total = usageCost + hipaaCost;

        return {
          perMin,
          billedMins: Math.round(billedMins),
          usageCost,
          wasteCost: wasteMins * perMin,
          platformFee: 0,
          hipaaCost,
          total,
          breakdown: [
            `Orchestration ($0.055) + TTS ($${ttsRate.toFixed(3)}) + LLM ($${llmRate.toFixed(3)}) + Telephony ($${telRate.toFixed(3)}) = $${perMin.toFixed(3)}/min`,
            `Billed mins incl. ${hangupWastePct}% hangup/voicemail waste: ${Math.round(billedMins).toLocaleString()} mins`,
            needHipaa ? `HIPAA Compliance Add-on: +$1,000/mo` : `Platform base fee: $0/mo (20 concurrent calls free)`
          ]
        };
      }
    },
    {
      id: "vapi",
      name: "Vapi",
      tagline: "Modular developer API ($0.05/min hosting + BYOK APIs)",
      billingUnit: "Per Min + BYOK Pass-Through",
      headlineRate: "$0.05/min*",
      latency: "600–900ms",
      hipaaAddon: 2000,
      gotcha: "$0.05/min is ONLY orchestration! Add Deepgram + OpenAI + ElevenLabs + Twilio (which rounds calls UP to full minutes). HIPAA add-on is $2,000/mo.",
      affiliateUrl: "https://vapi.ai/?aff=owen",
      ctaLabel: "Explore Vapi",
      calculate: ({ mins, hangupWastePct, voiceTier, llmTier, carrier, needHipaa }) => {
        // Twilio rounds short hangups up, adding ~12% extra carrier/minute drag
        const roundingDrag = carrier === "twilio" ? 1.12 : 1.0;
        const billedMins = (mins / (1 - hangupWastePct / 100)) * roundingDrag;
        const wasteMins = billedMins - mins;
        const orchRate = 0.05;
        const sttRate = 0.01;
        const ttsRate = voiceTier === "elevenlabs" ? 0.08 : 0.032;
        const llmRate = llmTier === "frontier" ? 0.05 : 0.01;
        const telRate = carrier === "telnyx" ? 0.006 : 0.014;
        const perMin = orchRate + sttRate + ttsRate + llmRate + telRate;
        const platformFee = 0; // PAYG default ($29/mo Core package is optional)
        const usageCost = billedMins * perMin;
        const hipaaCost = needHipaa ? 2000 : 0;
        const total = usageCost + platformFee + hipaaCost;

        return {
          perMin,
          billedMins: Math.round(billedMins),
          usageCost,
          wasteCost: wasteMins * perMin,
          platformFee,
          hipaaCost,
          total,
          breakdown: [
            `Vapi ($0.05) + STT ($0.01) + TTS ($${ttsRate.toFixed(3)}) + LLM ($${llmRate.toFixed(3)}) + Carrier ($${telRate.toFixed(3)}) = $${perMin.toFixed(3)}/min`,
            carrier === "twilio" ? `Includes ~12% Twilio minute-rounding drag` : `Telnyx SIP trunking (no Twilio rounding penalty)`,
            needHipaa ? `HIPAA Enterprise Add-on: +$2,000/mo` : `PAYG base: $0/mo (Core $29/mo optional)`
          ]
        };
      }
    },
    {
      id: "elevenlabs",
      name: "ElevenLabs Agents",
      tagline: "Best-in-class native voice realism (subscription pools)",
      billingUnit: "Monthly Tier (~$0.08/min + LLM)",
      headlineRate: "$0.08/min",
      latency: "550–750ms",
      hipaaAddon: 1500,
      gotcha: "Subscription tiers cap concurrency & minutes. LLM tokens and Twilio telephony are billed separately on top of the ~$0.08/min speech rate.",
      affiliateUrl: "https://try.elevenlabs.io/5anlrc0o88ml",
      ctaLabel: "Try ElevenLabs",
      calculate: ({ mins, hangupWastePct, llmTier, carrier, needHipaa }) => {
        const billedMins = mins / (1 - hangupWastePct / 100);
        const wasteMins = billedMins - mins;
        const speechRate = 0.08;
        const llmRate = llmTier === "frontier" ? 0.045 : 0.008;
        const telRate = carrier === "telnyx" ? 0.006 : 0.014;
        const perMin = speechRate + llmRate + telRate;
        const usageCost = Math.max(99, billedMins * perMin); // Pro starts at $99/mo
        const hipaaCost = needHipaa ? 1500 : 0;
        const total = usageCost + hipaaCost;

        return {
          perMin,
          billedMins: Math.round(billedMins),
          usageCost,
          wasteCost: wasteMins * perMin,
          platformFee: 0,
          hipaaCost,
          total,
          breakdown: [
            `Native Voice+STT (~$0.080) + LLM ($${llmRate.toFixed(3)}) + Telephony ($${telRate.toFixed(3)}) = $${perMin.toFixed(3)}/min`,
            `Minimum Pro subscription floor: $99/mo`,
            needHipaa ? `HIPAA Business/Enterprise BAA: ~$1,500+/mo` : `Native ultra-realistic voice included`
          ]
        };
      }
    },
    {
      id: "deepgram_agent",
      name: "Deepgram Voice Agent API",
      tagline: "Single-bill WebSocket bundle (STT + LLM + Aura TTS)",
      billingUnit: "Per Connected Minute",
      headlineRate: "$0.075/min",
      latency: "450–650ms",
      hipaaAddon: 400, // Growth/Enterprise BAA commitment amortized
      gotcha: "Billed per active WebSocket minute ($0.075 PAYG). Cheapest predictable single-vendor bill if you don't need ElevenLabs voices.",
      affiliateUrl: "https://deepgram.com/",
      ctaLabel: "Get $200 Free Credits",
      calculate: ({ mins, hangupWastePct, llmTier, carrier, needHipaa }) => {
        const billedMins = mins / (1 - hangupWastePct / 100);
        const wasteMins = billedMins - mins;
        const bundleRate = llmTier === "frontier" ? 0.11 : 0.075;
        const telRate = carrier === "telnyx" ? 0.006 : 0.014;
        const perMin = bundleRate + telRate;
        const usageCost = billedMins * perMin;
        const hipaaCost = needHipaa ? 400 : 0;
        const total = usageCost + hipaaCost;

        return {
          perMin,
          billedMins: Math.round(billedMins),
          usageCost,
          wasteCost: wasteMins * perMin,
          platformFee: 0,
          hipaaCost,
          total,
          breakdown: [
            `All-in WebSocket Bundle ($${bundleRate.toFixed(3)}) + Carrier ($${telRate.toFixed(3)}) = $${perMin.toFixed(3)}/min`,
            `Single-vendor invoice (Aura-2 TTS + Nova STT + LLM)`,
            needHipaa ? `Growth/Enterprise BAA commitment (~$400/mo equiv.)` : `Zero base subscription on PAYG`
          ]
        };
      }
    },
    {
      id: "bland",
      name: "Bland AI",
      tagline: "Proprietary full-stack voice engine for high-volume outbound",
      billingUnit: "Per Min + Platform Tier",
      headlineRate: "$0.12–$0.14/min",
      latency: "600–850ms",
      hipaaAddon: 1500,
      gotcha: "Lowering rate from $0.14 to $0.12/min requires the $299/mo Build subscription — hurts low-volume teams under 2,000 mins/mo.",
      affiliateUrl: "https://www.bland.ai/",
      ctaLabel: "Visit Bland AI",
      calculate: ({ mins, hangupWastePct, carrier, needHipaa }) => {
        const billedMins = mins / (1 - hangupWastePct / 100);
        const wasteMins = billedMins - mins;
        const telRate = carrier === "telnyx" ? 0.006 : 0.014;
        // Compare Start ($0 + $0.14) vs Build ($299 + $0.12)
        const startTotal = billedMins * (0.14 + telRate);
        const buildTotal = 299 + billedMins * (0.12 + telRate);
        const useBuild = buildTotal < startTotal;
        const platformFee = useBuild ? 299 : 0;
        const perMin = (useBuild ? 0.12 : 0.14) + telRate;
        const usageCost = billedMins * perMin;
        const hipaaCost = needHipaa ? 1500 : 0;
        const total = usageCost + platformFee + hipaaCost;

        return {
          perMin,
          billedMins: Math.round(billedMins),
          usageCost,
          wasteCost: wasteMins * perMin,
          platformFee,
          hipaaCost,
          total,
          breakdown: [
            useBuild ? `Build Tier ($299/mo) + $0.12/min + Telephony ($${telRate.toFixed(3)})` : `Start Tier ($0/mo) + $0.14/min + Telephony ($${telRate.toFixed(3)})`,
            `Proprietary closed-loop STT/LLM/TTS`,
            needHipaa ? `Enterprise BAA required (~$1,500+/mo)` : `Best for large-scale outbound campaigns`
          ]
        };
      }
    }
  ]
};
