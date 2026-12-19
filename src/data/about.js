const about = {
	fullName: "Abdul Rafay",

	bio: `I'm a final-year Cyber Security student at FAST-NUCES Islamabad (graduating June 2027) and a Junior Full Stack Developer at Markhor Systems, where I ship production SaaS platforms, AI-powered applications and mobile systems such as Veloxa, Caviendoo and Enhancia.

What pulls me forward is the security of AI systems that act in the real world. Language-model assistants are now given the power to change things in homes, plants and offices, and an assistant that can be talked into misbehaving should not hold unlimited authority. That question led me to Protect Lab, FAST-NUCES, where I built the first prototype of AEGIS, a zero-trust gateway that re-checks every request an AI agent makes instead of trusting a one-time login. With my team I am now building the redesigned AEGIS as my Final Year Project: a gateway between AI assistants and a whole smart home that bounds what any assistant can do without the owner.

My research interests are AI and agent security, access control and zero-trust architecture, systems security, and applied cryptography. The lesson I value most from AEGIS is that a defence is only as good as the evaluation behind it: our team audited our own prototype against our draft paper, withdrew the claims that did not hold and redesigned the system. I am looking for MS and PhD positions starting Fall 2027 where I can keep working this way.`,

	devBio: `Full-Stack Developer shipping production software at Markhor Systems, with hands-on experience across the full delivery lifecycle — backend architecture, REST API design, third-party service integration, and frontend development. Shipped Veloxa (a privacy-first mobile network intelligence app with native Swift/Kotlin modules), Caviendoo (a multi-country agricultural intelligence atlas with D3.js and PostGIS), Enhancia (an AI-powered real-estate media platform), and SaaS platforms like Memora and Aurixon. Proficient in React, Next.js, React Native, Node.js, Fastify, PostgreSQL, MongoDB, and TypeScript. Deep experience integrating AI services (OpenAI, Anthropic Claude, Gemini), building subscription systems with Stripe, and engineering secure authentication flows including JWT rotation, OAuth, and magic-link auth.`,

	cyberBio: `Security engineer focused on AI and agent security. My main project is AEGIS. Its first version, built during an Applied R&D internship at Protect Lab, FAST-NUCES, was a five-layer zero-trust gateway for an AI agent controlling an industrial pump simulator, with device-bound identity (OIDC, TPM-backed keys), mutual TLS between gRPC services, policy-as-code (OPA/Rego), short-lived capability tokens and a replicated, hash-chained audit ledger. The redesigned AEGIS, my Final Year Project, sits between AI assistants and a whole smart home: the assistant never holds a hub credential, learned checks may only restrict, every permitted action gets a single-use signed permission, and an owner-signed budget in physical units bounds what any assistant can do without the owner. Beyond AEGIS, I have built a zero-trust authentication platform (VeriChain AI) with zero-knowledge proofs, mTLS and an Isolation Forest risk engine; post-quantum secure messaging with ML-KEM-768 and ML-DSA-65; and an AI-assisted forensics engine (Vigilance). Also experienced in SOC automation (Wazuh, TheHive, Cortex, MISP), penetration testing and digital forensics.`,

	education: [
		{
			degree: "BS Cyber Security",
			institution: "FAST NUCES Islamabad",
			dates: "Aug 2023 – Jun 2027 (expected)",
			location: "Islamabad, Pakistan",
			details: [
				"CGPA 3.72 / 4.00",
				"Gold Medal, Department of Cyber Security",
				"Dean's List every semester; earlier Silver Medal",
				"Final Year Project: AEGIS, security gateway for AI assistants in the smart home",
			],
		},
	],

	researchInterests: [
		"AI and LLM-agent security",
		"Access control and zero-trust architecture",
		"Systems security",
		"Applied cryptography and privacy",
	],

	values: [
		"Integrity",
		"Curiosity",
		"Ethical Practice",
		"Collaboration",
		"Continuous Learning",
		"Innovation",
		"Resilience",
		"Accountability",
	],
};

export default about;
