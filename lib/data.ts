export const personalInfo = {
  name: "Pooja Reddy Koppula",
  title: "Data Analyst",
  tagline: "Transforming Data into Business Value",
  email: "poojareddy272001@gmail.com",
  phone: "", // Removed for privacy
  location: "Memphis, TN",
  linkedin: "https://www.linkedin.com/in/pooja-reddy-koppula/",
  github: "https://github.com/poojareddy",
  portfolio: "https://poojareddy.dev",
  summary: `Results-driven Data Analyst with 3+ years of experience transforming complex data into actionable business insights. Expert in SQL, Python, R, Tableau, and Power BI with proven track record of delivering $5M+ in measurable business value through data-driven insights and strategic recommendations. Currently pursuing MS in Management Information Systems at University of Memphis.`,
  highlights: [
    "$5M+ in measurable business value delivered",
    "40% improvement in key performance indicators",
    "$500K+ in cost reductions achieved",
    "1000+ users served with self-service analytics",
    "25% increase in operational efficiency"
  ]
};

export const experience = [
  {
    title: "Summer Intern",
    company: "St. Jude Children's Research Hospital - ALSAC",
    location: "Memphis, TN",
    period: "May 2024 - Sep 2024",
    current: false,
    description: "Contributing to healthcare analytics and research data management initiatives.",
    achievements: [
      "Supported data analysis for research initiatives",
      "Contributed to healthcare analytics projects",
      "Assisted in data quality improvement efforts"
    ]
  },
  {
    title: "Senior Data Analyst",
    company: "Cluster IT Solutions",
    location: "Hyderabad, India",
    period: "Aug 2021 - Jul 2023",
    current: false,
    description: "Led enterprise-wide analytics initiatives driving significant business value through data-driven insights.",
    achievements: [
      "Generated $2M+ revenue increase through predictive models identifying high-value customer segments",
      "Saved $500K annually through inventory optimization analytics reducing excess stock by 30%",
      "Improved conversion rate by 25% via A/B testing framework analyzing 100+ experiments",
      "Reduced customer churn by 22% using machine learning models with 91% accuracy",
      "Built 50+ Power BI/Tableau dashboards serving real-time insights to 1000+ stakeholders",
      "Optimized 500+ SQL queries reducing execution time by 75%",
      "Implemented statistical models improving forecast accuracy from 70% to 94%"
    ]
  },
  {
    title: "Data Analyst Intern",
    company: "Cluster IT Solutions",
    location: "Hyderabad, India",
    period: "Jan 2020 - Jul 2020",
    current: false,
    description: "Developed foundational analytics capabilities and automated reporting systems.",
    achievements: [
      "Increased customer retention by 15% through cohort analysis",
      "Saved 30 hours/week by automating 25+ reports using Power BI",
      "Prevented $200K fraud losses via anomaly detection analysis",
      "Improved data quality by 20% through validation scripts",
      "Reduced process time by 40% by analyzing workflows"
    ]
  }
];

export const skills = {
  "Programming & Query Languages": [
    "SQL (Advanced)", "Python", "R", "SAS", "MATLAB", "VBA", "DAX", "M Query"
  ],
  "Data Visualization & BI": [
    "Tableau", "Power BI", "Looker", "QlikView", "Google Data Studio", "Domo", "Excel (Advanced)"
  ],
  "Databases & Big Data": [
    "MySQL", "PostgreSQL", "SQL Server", "Oracle", "MongoDB", "Snowflake", "Redshift", "BigQuery", "Spark", "Hadoop"
  ],
  "Cloud & Automation": [
    "AWS", "Azure", "GCP", "Databricks", "Airflow", "Alteryx", "Informatica"
  ],
  "Statistical Analysis & ML": [
    "Hypothesis Testing", "Regression Analysis", "Time Series", "A/B Testing", "Machine Learning", "Predictive Modeling", "Clustering", "Forecasting"
  ],
  "Business Domains": [
    "Customer Analytics", "Marketing Analytics", "Financial Analysis", "Operations Analytics", "Risk Analytics", "Revenue Management"
  ]
};

export const projects = [
  {
    title: "Customer Analytics Platform",
    impact: "$3M Revenue Impact",
    description: "Built end-to-end customer analytics platform with segmentation, CLV modeling, and churn prediction",
    technologies: ["SQL", "Python", "Tableau", "Machine Learning", "AWS"],
    achievements: [
      "Enabled targeted marketing increasing revenue by $3M",
      "Reduced customer acquisition cost by 30%",
      "Improved retention by 25%",
      "Processed 100M+ events daily with 5 ML models"
    ],
    metrics: {
      revenue: "$3M+",
      efficiency: "30%",
      accuracy: "91%"
    }
  },
  {
    title: "Real-Time Operations Dashboard",
    impact: "40% Efficiency Gain",
    description: "Developed real-time operations command center with automated KPI tracking and alerting",
    technologies: ["Power BI", "SQL Server", "Python", "Azure", "REST APIs"],
    achievements: [
      "Reduced decision time from days to hours",
      "Improved SLA compliance from 75% to 95%",
      "Saved $400K/year in operational costs",
      "Integrated 15 data sources with 50+ KPIs"
    ],
    metrics: {
      efficiency: "40%",
      compliance: "95%",
      savings: "$400K"
    }
  },
  {
    title: "Pricing Optimization Engine",
    impact: "18% Revenue Growth",
    description: "Built dynamic pricing model using elasticity analysis and demand forecasting",
    technologies: ["R", "Python", "Statistical Modeling", "A/B Testing", "BigQuery"],
    achievements: [
      "Increased revenue by 18% ($2.5M)",
      "Improved margin by 5%",
      "Maintained 95% price competitiveness",
      "Analyzed 5 years of historical data"
    ],
    metrics: {
      revenue: "$2.5M",
      growth: "18%",
      margin: "5%"
    }
  },
  {
    title: "Marketing Attribution Model",
    impact: "35% ROAS Improvement",
    description: "Implemented data-driven attribution using Markov chains and incremental testing",
    technologies: ["SQL", "Python", "Google Analytics", "Tableau"],
    achievements: [
      "Optimized channel mix improving ROAS by 35%",
      "Reduced wasted spend by $1.5M",
      "Analyzed 10M+ touchpoints across 15 channels",
      "Built automated optimization recommendations"
    ],
    metrics: {
      roas: "35%",
      savings: "$1.5M",
      scale: "10M+"
    }
  },
  {
    title: "Fraud Detection System",
    impact: "$2M Loss Prevention",
    description: "Developed ML-based fraud scoring analyzing behavioral features in real-time",
    technologies: ["Python", "Machine Learning", "SQL", "Kafka"],
    achievements: [
      "Prevented $2M in fraud losses",
      "Achieved 94% detection rate",
      "2% false positive rate",
      "Processed 1M+ transactions daily"
    ],
    metrics: {
      prevented: "$2M",
      accuracy: "94%",
      scale: "1M+ daily"
    }
  },
  {
    title: "Healthcare Analytics",
    impact: "18% Readmission Reduction",
    description: "Analyzed patient data to predict readmission risk and optimize clinical operations",
    technologies: ["SAS", "R", "Tableau", "SQL", "Predictive Modeling"],
    achievements: [
      "Reduced 30-day readmissions by 18%",
      "Decreased average wait time by 25 minutes",
      "Improved patient satisfaction by 22%",
      "87% AUC for readmission model"
    ],
    metrics: {
      reduction: "18%",
      accuracy: "87%",
      satisfaction: "22%"
    }
  }
];

export const education = [
  {
    degree: "Master of Science in Management Information Systems",
    school: "University of Memphis, Fogelman College of Business",
    location: "Memphis, TN",
    period: "Aug 2023 - May 2025",
    gpa: "3.8/4.0",
    coursework: [
      "Data Mining", "Business Intelligence", "Statistical Methods", 
      "Machine Learning", "Database Management", "Predictive Analytics"
    ]
  },
  {
    degree: "Bachelor of Technology in Computer Science Engineering",
    school: "Jawaharlal Nehru Technological University",
    location: "Hyderabad, India",
    period: "2017 - 2021",
    gpa: "3.7/4.0",
    coursework: [
      "Database Systems", "Statistics", "Data Structures", 
      "Algorithms", "Data Warehousing", "Probability Theory"
    ]
  }
];

export const certifications = [
  {
    name: "Google Data Analytics Professional Certificate",
    issuer: "Google",
    year: "2023",
    icon: "google"
  },
  {
    name: "Microsoft Power BI Data Analyst Associate",
    issuer: "Microsoft",
    year: "2023",
    icon: "microsoft"
  },
  {
    name: "Tableau Desktop Specialist",
    issuer: "Tableau",
    year: "2023",
    icon: "tableau"
  },
  {
    name: "AWS Data Analytics Specialty",
    issuer: "Amazon Web Services",
    year: "2023",
    icon: "aws"
  },
  {
    name: "SAS Statistical Business Analyst",
    issuer: "SAS",
    year: "2022",
    icon: "sas"
  }
];

export const achievements = [
  {
    title: "Data Science Hackathon Winner",
    year: "2023",
    description: "Developed real-time fraud detection system with 95% accuracy"
  },
  {
    title: "Kaggle Expert",
    year: "2023",
    description: "Top 10% in multiple competitions including sales forecasting"
  },
  {
    title: "Published Research",
    year: "2023",
    description: "2 papers on predictive analytics in peer-reviewed journals"
  },
  {
    title: "Tech Blog",
    year: "Ongoing",
    description: "15K+ subscribers sharing SQL tips and analytics best practices"
  }
];

export const metrics = {
  businessValue: "$5M+",
  costSavings: "$1.5M+",
  efficiency: "500+ hours/month",
  userBase: "1000+ users",
  accuracy: "94%",
  projects: "40+"
};