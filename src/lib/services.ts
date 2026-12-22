export interface Service {
  id: string;
  title: string;
  problem: string;
  work: string;
  related?: { label: string; href: string };
}

export const services: Service[] = [
  {
    id: 'risk-management',
    title: 'Cybersecurity risk management',
    problem: 'Your risk list is long, and nobody agrees on what to fix first.',
    work: 'I identify, assess and rank cyber risks against your business objectives. You get a risk register, a treatment plan and reporting your executives can act on.',
    related: { label: 'What Microsoft Foundry sends out of Canada', href: '/blog/FoundryDataResidency/' },
  },
  {
    id: 'security-architecture',
    title: 'Security architecture',
    problem: 'The diagram says one thing and your systems do another.',
    work: 'I design and review enterprise security architecture using SABSA, TOGAF and Zero Trust. That covers network segmentation, identity design and secure-by-default cloud patterns, written as blueprints your teams can build from.',
    related: { label: 'The five patterns of cross-cloud identity', href: '/blog/IAM2/' },
  },
  {
    id: 'multi-cloud',
    title: 'Multi-cloud solution architecture',
    problem: 'Each cloud arrived with its own identity model, governance and bill.',
    work: 'I design workload architectures across AWS, Microsoft Azure and Oracle Cloud. I help you plan adoption, control cost and apply the same governance to hybrid and multi-cloud environments.',
    related: { label: 'The IAM architecture decision matrix', href: '/blog/IAM1/' },
  },
  {
    id: 'posture-management',
    title: 'Security posture management',
    problem: 'You passed the last review, and your settings have drifted since.',
    work: 'I implement and tune CSPM, SSPM and CIEM tooling, set baselines and track your posture against CIS and NIST CSF. Each score comes with a remediation roadmap.',
    related: { label: 'Conditional Access Policy Linter', href: '/products/ca-policy-linter/' },
  },
  {
    id: 'vulnerability-management',
    title: 'Vulnerability management',
    problem: 'Scanners find thousands of issues, and your teams can only fix some of them.',
    work: 'I build or mature programs that rank vulnerabilities by risk across infrastructure, applications and suppliers. That includes agreed fix times, metrics dashboards and checks inside your DevSecOps pipelines.',
    related: { label: 'Scoring CVE risk with XGBoost', href: '/blog/MLRiskScoring/' },
  },
  {
    id: 'program-development',
    title: 'Cybersecurity program development',
    problem: 'Security depends on a few people instead of a program.',
    work: 'I define the governance, policies and operating model, aligned to ISO 27001, NIST CSF and the CIS Controls. Then I help you put the people, processes and technology in place to run it.',
  },
];
