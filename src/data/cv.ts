export interface CVData {
  personal: {
    name: string;
    title: string;
    email: string;
    phone?: string;
    location?: string;
    linkedin?: string;
    github?: string;
    website?: string;
    summary: string;
  };
  experience: Array<{
    title: string;
    company: string;
    location?: string;
    period: string;
    description: string[];
  }>;
  education: Array<{
    degree: string;
    institution: string;
    location?: string;
    period: string;
    description?: string;
  }>;
  skills: {
    [category: string]: string[];
  };
  awards?: Array<{
    title: string;
    organization: string;
    year: string;
    description: string;
  }>;
}

export const cvData: CVData = {
  personal: {
    name: "Rahadian Arif Rasyid",
    title: "DevOps Engineer & Cloud Specialist",
    email: "dianraha11@gmail.com",
    github: "github.com/rahadiangg",
    location: "Yogyakarta, Indonesia",
    website: "youtube.com/@rahadiangg",
    summary: "Tech-driven problem solver passionate about DevOps, Cloud Computing, and Networking. As a HashiCorp Ambassador, I actively engage with the community and contribute to open-source projects. I have hands-on experience with tools like Docker, Terraform, and Kubernetes, deploying solutions across cloud platforms such as GCP, AWS, and Huawei Cloud. I also share insights and tutorials on my YouTube channel @rahadiangg, aiming to educate and inspire others in the tech community."
  },
  experience: [
    {
      title: "IT Infrastructure",
      company: "AINO Indonesia",
      location: "Yogyakarta",
      period: "November 2023 - Present",
      description: [
        "Performs tasks as DevOps Engineer and focuses on Research and Development to optimize resources, costs, and workflows",
        "Built internal applications using Golang and combined with open source tools to solve internal problems"
      ]
    },
    {
      title: "Cloud Engineer",
      company: "Sonar Platform",
      location: "Jakarta (Remote)",
      period: "March 2022 - September 2023",
      description: [
        "Manage infrastructure, innovate, and optimize applications that run across countries on Huawei Cloud and Alibaba Cloud",
        "Make infrastructure in the cloud comply with ISO-27001, PCI-DSS, and INDO-PDPA standards"
      ]
    },
    {
      title: "DevOps Governance Lead",
      company: "GoToko",
      location: "Jakarta (Remote)",
      period: "April 2022 - April 2023",
      description: [
        "Work as DevOps Governance & Observability. Focus on how to make infrastructure secure & cheap",
        "Successfully cut infra costs by about 30%",
        "Manage several monitoring tools such as Prometheus, Grafana, Loki, and Jaeger",
        "DevOps Governance & Observability is only a role in the sprint, still doing other DevOps tasks in general"
      ]
    },
    {
      title: "Project Manager",
      company: "Azura Labs",
      location: "Semarang",
      period: "September 2020 - February 2022",
      description: [
        "Leading teams and collaborating with cross-divisional teams to complete IT projects",
        "Develop and control features from PRD stage to production",
        "Responsible for time estimation and communication to clients",
        "Managed projects: RSIGM (Hospital Information System), Charlie Hospital (Hospital Information System), First Resources Group (Internal application of oil palm)"
      ]
    }
  ],
  education: [
    {
      degree: "Bachelor of Technical Information",
      institution: "Universitas Dian Nuswantoro",
      location: "Semarang",
      period: "2017 - 2021"
    },
    {
      degree: "Cloud Engineer Graduate",
      institution: "Bangkit Academy led by Google, Tokopedia, Gojek & Traveloka",
      period: "February 2021 - July 2021",
      description: "Bangkit 2021"
    },
    {
      degree: "IT Essentials & CCNA Routing and Switching",
      institution: "Cisco Networking Academy",
      period: "2015 - 2017"
    }
  ],
  skills: {
    "Cloud Platforms": ["Google Cloud Platform (GCP)", "AWS", "Huawei Cloud", "Alibaba Cloud"],
    "DevOps & Infrastructure": ["Docker", "Terraform", "Kubernetes", "Prometheus", "Grafana", "Loki", "Jaeger"],
    "Programming": ["Golang", "Python"],
    "Networking": ["Cisco CCNA", "MikroTik", "Routing & Switching", "DNS", "DHCP", "Firewall"],
    "Compliance & Security": ["ISO-27001", "PCI-DSS", "INDO-PDPA"],
    "Community": ["HashiCorp Ambassador", "YouTube Content Creator (@rahadiangg)", "Open Source Contributor"],
    "Certifications": [
      "HCIP Cloud Service: Solutions Architect (Huawei Cloud)",
      "HCIA Cloud Service (Huawei Cloud)",
      "MikroTik Certified Network Associate (MTCNA)",
      "Google Cloud Certified Cloud Digital Leader (CDL)"
    ]
  },
  awards: [
    {
      title: "1st Winner of LKS IT Support",
      organization: "Kabupaten Kudus",
      year: "2016",
      description: "Configure Linux servers with various services such as Firewall, DNS, Mail, WebMail, DHCP and FTP servers combined with MikroTik"
    },
    {
      title: "3rd Winner of National Techcomfest Network Competition",
      organization: "National Competition",
      year: "2017",
      description: "Configuring Cisco network simulations with many routers and switches in Indonesia to connect one area to another with static and dynamic routing"
    },
    {
      title: "2nd Winner of GEMASTIK: ICT Business Development",
      organization: "National Competition",
      year: "2018",
      description: "Create and develop internet network infrastructure for unreached areas so that people can get digital services"
    }
  ]
};
