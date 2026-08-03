export const profile = {
    name: "Kimberly B. Sales",
    headline: "System Administrator | Cloud Support Engineer | Virtual Assistant | Customer Support",
  
    tagline:
      "Helping businesses improve operations through cloud technologies, automation, technical troubleshooting, and exceptional customer support.",
  
    email: "saleskimberly.b@gmail.com",
  
    github: "https://github.com/kimberlysales",
  
    linkedin: "https://www.linkedin.com/in/kimberly-sales-80aa09267/",
  
    resume: "/resume/Kimberly_Sales_Resume.pdf",
  
    location: "Philippines",
  };
export const projects = [
    {
      id: 1,
      title: "AI Production Triage Assistant",
      subtitle: "Internal Gemini Gem",
      impact: "Increased ticket resolution capacity from 2–3 tickets per week to approximately 8 tickets per week.",
  
      challenge:
        "Production engineers manually searched historical incidents to identify similar issues, perform root cause analysis and determine the appropriate support team, resulting in time-consuming investigations and inconsistent troubleshooting.",
  
      solution:
        "Designed and developed an internal Gemini Gem that automatically identified similar production incidents, provided step-by-step root cause analysis guidance, recommended potential resolutions, routed issues to the appropriate support team, and surfaced historical fixes, significantly reducing investigation time.",
  
      technologies: [
        "Gemini",
        "Google Cloud Platform",
        "Jira",
        "SQL"
      ]
    },
  
    {
      id: 2,
      title: "Production Monitoring Automation",
      subtitle: "Cloud Operations",
  
      impact: "Reduced manual production monitoring by approximately 90%.",
  
      challenge:
        "Engineers spent significant time performing repetitive production monitoring and validation checks.",
  
      solution:
        "Developed automation scripts that continuously monitored production environments, leaving only scheduled spot checks for validation.",
  
      technologies: [
        "LQL",
        "Cloud Monitoring",
        "Logs Explorer",
        "Automation",
        "PromQL",
        "MQL"
      ]
    },
  
    {
      id: 3,
      title: "Cloud Monitoring & Alerting",
      subtitle: "Incident Response",
  
      impact: "Improved incident response time by approximately 50%.",
  
      challenge:
        "Critical production failures depended on manual monitoring before engineers became aware of incidents.",
  
      solution:
        "Implemented automated dashboards, PromQL and MQL alerts, and notification channels that immediately alerted engineers when production issues occurred.",
  
      technologies: [
        "Cloud Monitoring",
        "Compute Monitoring",
        "PromQL",
        "MQL",
        "Logs Explorer",
        "Apache Airflow"
      ]
    },
  
    {
      id: 4,
      title: "Production Incident Investigation",
      subtitle: "Root Cause Analysis",
  
      impact: "Improved production stability through faster issue investigation.",
  
      challenge:
        "Complex production failures required investigation across multiple cloud services before services could be restored.",
  
      solution:
        "Performed root cause analysis on production incidents and collaborated with developers to restore critical services.",
  
      technologies: [
        "Google Kubernetes Engine",
        "Compute Monitoring",
        "BigQuery",
        "Logs Explorer",
        "ServiceNow",
        "Apache Airflow",
        "Cloud Monitoring"


      ]
    }
  ];