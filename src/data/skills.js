const skills = {
  // Developer Track
  devStack: {
    languages: ["JavaScript", "TypeScript", "Python", "C++", "SQL"],
    frontend: ["React.js", "React Native", "Next.js", "Tailwind CSS", "D3.js", "HTML", "CSS"],
    backend: ["Node.js", "Express.js", "Fastify", "FastAPI", "gRPC", "REST APIs", "JWT Auth", "Laravel", "PHP", "Stripe", "Moyasar", "OpenAI API", "Gemini API", "BullMQ"],
    databases: ["PostgreSQL", "MongoDB", "Mongoose", "MySQL", "Redis", "SQLite"],
    devTools: ["Git", "GitHub", "Docker", "Kubernetes", "AWS (EC2, k3s)", "Prisma", "Supabase Storage", "AWS S3", "Cloudflare R2", "Coolify", "Traefik", "Postman", "VS Code"],
  },

  // Security Track
  securityArsenal: {
    soarSiem: ["Wazuh", "TheHive", "Cortex", "MISP"],
    pentestTools: ["Metasploit", "Burp Suite", "Nmap", "SQLmap", "Nikto", "Hydra", "ffuf"],
    idsFirewall: ["Snort", "pfSense", "Suricata"],
    forensics: ["FTK Imager", "Wireshark", "Autopsy", "FAISS", "RAG"],
    identityGovernance: ["OIDC/OAuth2 + PKCE", "RFC 9421 HTTP Signatures", "Home Assistant", "Keycloak", "OPA/Rego", "Zero-Trust Architecture", "IAM"],
    cryptography: ["ZKP", "Groth16", "mTLS", "ML-KEM-768", "ML-DSA-65", "Ed25519 / COSE", "HMAC", "TPM / Windows CNG", "Solidity"],
    os: ["Kali Linux", "Ubuntu", "Windows"],
    cloud: ["Docker", "Kubernetes", "Traefik"],
  },

  // Shared
  soft: [
    "Problem-Solving",
    "Time Management",
    "Team Collaboration",
    "Communication",
    "Critical Thinking",
    "Adaptability",
    "Leadership",
  ],
};

export default skills;
