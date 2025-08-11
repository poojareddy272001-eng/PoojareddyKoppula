export default function SEO() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Pooja Reddy Koppula",
    "alternateName": "Pooja Koppula",
    "url": "https://poojareddykoppula.com",
    "image": "https://poojareddykoppula.com/og-image.png",
    "sameAs": [
      "https://www.linkedin.com/in/pooja-reddy-koppula/",
      "https://github.com/poojareddy"
    ],
    "jobTitle": "Data Analyst",
    "worksFor": {
      "@type": "Organization",
      "name": "Data Analytics Professional"
    },
    "description": "Data Analyst with 3+ years of experience transforming complex data into actionable business insights. Expert in SQL, Python, R, Tableau, and Power BI.",
    "email": "poojareddy272001@gmail.com",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Memphis",
      "addressRegion": "TN",
      "addressCountry": "US"
    },
    "alumniOf": [
      {
        "@type": "EducationalOrganization",
        "name": "University of Memphis",
        "department": "Management Information Systems"
      },
      {
        "@type": "EducationalOrganization",
        "name": "Osmania University",
        "department": "Computer Science"
      }
    ],
    "knowsAbout": [
      "Data Analysis",
      "Business Intelligence",
      "SQL",
      "Python",
      "R Programming",
      "Tableau",
      "Power BI",
      "Machine Learning",
      "Statistical Analysis",
      "Data Visualization",
      "ETL",
      "Big Data",
      "Cloud Computing",
      "AWS",
      "Azure"
    ],
    "hasCredential": [
      {
        "@type": "EducationalOccupationalCredential",
        "name": "Azure Data Engineer Associate",
        "credentialCategory": "Certification",
        "recognizedBy": {
          "@type": "Organization",
          "name": "Microsoft"
        }
      },
      {
        "@type": "EducationalOccupationalCredential",
        "name": "Alteryx Designer Core",
        "credentialCategory": "Certification",
        "recognizedBy": {
          "@type": "Organization",
          "name": "Alteryx"
        }
      }
    ]
  };

  const websiteStructuredData = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "Pooja Reddy Koppula Portfolio",
    "alternateName": "PK Portfolio",
    "url": "https://poojareddykoppula.com",
    "description": "Professional portfolio of Pooja Reddy Koppula - Data Analyst specializing in Business Intelligence and Analytics",
    "publisher": {
      "@type": "Person",
      "name": "Pooja Reddy Koppula"
    },
    "potentialAction": {
      "@type": "SearchAction",
      "target": {
        "@type": "EntryPoint",
        "urlTemplate": "https://poojareddykoppula.com/?search={search_term_string}"
      },
      "query-input": "required name=search_term_string"
    }
  };

  const breadcrumbStructuredData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://poojareddykoppula.com"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "About",
        "item": "https://poojareddykoppula.com#about"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": "Experience",
        "item": "https://poojareddykoppula.com#experience"
      },
      {
        "@type": "ListItem",
        "position": 4,
        "name": "Projects",
        "item": "https://poojareddykoppula.com#projects"
      },
      {
        "@type": "ListItem",
        "position": 5,
        "name": "Contact",
        "item": "https://poojareddykoppula.com#contact"
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteStructuredData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbStructuredData) }}
      />
    </>
  );
}