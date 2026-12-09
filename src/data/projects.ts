import type { Project } from "@/types"

export const projects: Project[] = [
  {
    slug: "customer-churn-prediction",
    title: "Customer Churn Prediction",
    searchDescription:
      "Try a Streamlit app that estimates customer churn risk from contract, service, and billing details. Explore how the classification models were trained and evaluated.",
    previewCaption: "the customer churn prediction form",
    category: "Machine Learning",
    description:
      "A machine learning application that estimates customer churn likelihood from customer, service, contract, and billing information.",
    problem:
      "The goal was to identify customers at risk of churning from customer, service, contract, and billing information.",
    solution:
      "Built a machine learning application that preprocesses the data, trains and evaluates classification models, and delivers churn predictions through Streamlit.",
    outcome: {
      verified: true,
      headline: "The model flagged",
      headlineAccent: "210 of 281 customers who left",
      summary:
        "On the held-out test set, the model identified about three quarters of the customers who churned. At the same risk threshold, it also flagged 176 customers who stayed.",
    },
    workflow: [
      "Data Preprocessing",
      "Feature Engineering",
      "Model Training",
      "Evaluation",
      "Prediction",
      "Streamlit Deployment",
    ],
    keyWork: [
      "Data preprocessing",
      "Exploratory analysis",
      "Feature engineering",
      "Classification modeling",
      "Model evaluation",
      "Model serialization",
      "Prediction workflow",
      "Streamlit deployment",
    ],
    technologies: [
      "Python",
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "Joblib",
      "Streamlit",
    ],
    image: "/images/projects/customer-churn.png",
    href: "/projects/customer-churn-prediction",
    githubUrl: "https://github.com/abdulrehmanml/customer-churn-prediction-ml",
    liveDemoUrl: "https://customer-churn-prediction-engine.streamlit.app/",
    projectLinksDescription: "Explore the source code and live application",
  },

  {
    slug: "sentiment-analysis",
    title: "Sentiment Analysis App",
    searchDescription:
      "Try a Streamlit app that classifies text as positive, negative, or neutral using TF-IDF and machine learning.",
    previewCaption: "the sentiment analysis form",
    category: "NLP",
    description:
      "A three-class sentiment analysis application that classifies text into positive, negative, and neutral sentiment using NLP and machine learning.",
    problem:
      "The goal was to classify social-media text into positive, negative, and neutral sentiment for clearer understanding of text feedback.",
    solution:
      "Built a three-class NLP application that preprocesses text, extracts TF-IDF features, evaluates classification models, and delivers predictions through Streamlit.",
    outcome: {
      verified: true,
      headline: "84% accuracy on",
      headlineAccent: "unseen social-media text",
      summary:
        "On a separate labeled dataset, the classifier assigned the correct positive, neutral, or negative label to 84.18% of examples.",
    },
    workflow: [
      "Text Preprocessing",
      "TF-IDF",
      "Model Training",
      "Evaluation",
      "Streamlit Deployment",
    ],
    keyWork: [
      "Text preprocessing",
      "Data preparation",
      "TF-IDF feature extraction",
      "Sentiment classification",
      "Model evaluation",
      "Prediction workflow",
      "Streamlit deployment",
    ],
    technologies: ["Python", "Scikit-learn", "TF-IDF", "NLP", "Streamlit"],
    image: "/images/projects/sentiment-analysis.png",
    href: "/projects/sentiment-analysis",
    githubUrl: "https://github.com/abdulrehmanml/sentiment-analysis-system",
    liveDemoUrl: "https://sentiment-analysis-system-nlp.streamlit.app/",
    projectLinksDescription: "Explore the source code and live application",
  },

  {
    slug: "agrofarm-ai",
    title: "AgroFarm AI",
    searchTitle: "AgroFarm AI – RAG Agronomy Assistant",
    searchDescription:
      "See how AgroFarm AI uses Gemini and ChromaDB to retrieve agricultural information and answer crop questions in a Streamlit app.",
    previewCaption: "the crop and field advice interface",
    category: "Generative AI",
    description:
      "AgroFarm AI is a RAG document assistant for agronomy. It searches agricultural reference material to answer crop and field questions.",
    problem:
      "The goal was to provide agricultural guidance using relevant domain knowledge while keeping responses specific to the user's context.",
    solution:
      "Built a Streamlit interface that retrieves passages with ChromaDB and passes them to Gemini alongside the user’s question.",
    outcome: {
      verified: true,
      headline: "A decision record for",
      headlineAccent: "crop recommendations",
      summary:
        "Growers can accept or reject a field recommendation. The app saves each decision in a log they can review later.",
    },
    workflow: [
      "Knowledge Preparation",
      "Information Retrieval",
      "Context Assembly",
      "Response Generation",
      "Streamlit Application",
    ],
    keyWork: [
      "Knowledge preparation",
      "Text processing",
      "Vector storage",
      "Information retrieval",
      "Context assembly",
      "LLM integration",
      "RAG pipeline",
      "Streamlit application",
    ],
    technologies: ["Python", "Gemini", "ChromaDB", "RAG", "Streamlit"],
    image: "/images/projects/agrofarm-ai.png",
    href: "/projects/agrofarm-ai",
    githubUrl: "https://github.com/abdulrehmanml/agrofarm-ai",
    liveDemoUrl: "https://agrofarm-ai.streamlit.app/",
    projectLinksDescription: "Explore the source code and live application",
  },

  {
    slug: "ecommerce-sales-profitability-analysis",
    title: "E-Commerce Sales & Profitability Analysis",
    searchDescription:
      "Explore how sales and profit vary by product, region, and discount in an e-commerce dataset. See the Python analysis, charts, and findings in the project report.",
    previewCaption: "the sales and profitability dashboard",
    category: "Data Analysis",
    description:
      "A data analysis project that explores e-commerce sales, profitability, customer segments, products, regions, and discount patterns.",
    problem:
      "The goal was to understand sales and profitability patterns across products, customers, regions, and discounts to support clearer business decisions.",
    solution:
      "Built a data analysis workflow that cleans and transforms transaction data, performs exploratory analysis, visualizes patterns, and derives business insights.",
    outcome: {
      verified: true,
      headline: "Philadelphia and Houston",
      headlineAccent: "recorded losses despite high sales",
      summary:
        "Across the dataset, the overall profit margin was 12.56%. Comparing profit by city revealed that both Philadelphia and Houston lost money over the period analyzed.",
    },
    workflow: [
      "Data Understanding",
      "Data Quality Assessment",
      "Feature Engineering",
      "Exploratory Data Analysis",
      "Business Analysis",
      "Insights & Recommendations",
    ],
    keyWork: [
      "Data quality assessment",
      "Data preprocessing",
      "Feature engineering",
      "Exploratory analysis",
      "Sales trend analysis",
      "Product and regional analysis",
      "Customer and discount analysis",
      "Business insights",
    ],
    technologies: [
      "Python",
      "Pandas",
      "NumPy",
      "Matplotlib",
      "Seaborn",
      "Jupyter",
    ],
    image: "/images/projects/ecommerce-sales-profitability-analysis.png",
    href: "/projects/ecommerce-sales-profitability-analysis",
    githubUrl:
      "https://github.com/abdulrehman-02/ecommerce-sales-profitability-analysis",
    documentationUrl:
      "https://github.com/abdulrehmanml/ecommerce-sales-profitability-analysis/blob/main/ecommerce-sales-analysis-report.pdf",
    projectLinksDescription: "Explore the source code and documentation",
  },

  {
    slug: "aws-secure-web-hosting-infrastructure",
    inquirySubject: "a cloud hosting project",
    title: "AWS Secure Web Hosting Infrastructure",
    searchDescription:
      "See how an Nginx site on Amazon EC2 accesses private S3 storage through an IAM role. Explore the architecture diagram and setup documentation.",
    previewCaption: "the EC2 and S3 architecture diagram",
    category: "Cloud Computing",
    description:
      "A hands-on AWS infrastructure project covering EC2 hosting, IAM permissions, and private S3 storage.",
    problem:
      "The goal was to build a small-business cloud infrastructure combining secure web hosting, storage, access control, backup, and basic cost management.",
    solution:
      "Built and configured an AWS environment using EC2, Nginx, IAM, Security Groups, S3, and an EC2 IAM role for secure infrastructure and storage workflows.",
    outcome: {
      verified: true,
      headline: "Private storage behind",
      headlineAccent: "a public web server",
      summary:
        "The architecture diagram shows two access paths. Visitors reach Nginx on EC2, while the instance uses temporary credentials from its IAM role to access the private S3 bucket.",
    },
    workflow: [
      "IAM & Access Control",
      "EC2 & Security Groups",
      "Nginx Web Hosting",
      "Private S3 Storage",
      "EC2-S3 Integration",
      "Backup & Validation",
    ],
    keyWork: [
      "IAM user and group management",
      "MFA and permission validation",
      "EC2 server configuration",
      "Security Group configuration",
      "Nginx web hosting",
      "Private S3 configuration",
      "EC2 IAM role integration",
      "Infrastructure troubleshooting",
    ],
    technologies: ["AWS", "EC2", "S3", "IAM", "Linux", "Nginx"],
    image: "/images/projects/aws-secure-web-hosting.png",
    href: "/projects/aws-secure-web-hosting-infrastructure",
    githubUrl:
      "https://github.com/abdulrehmanml/aws-secure-web-hosting-infrastructure",
    documentationUrl:
      "https://github.com/abdulrehmanml/aws-secure-web-hosting-infrastructure/blob/main/documentation/AWSProjectDocumentation.pdf",
    projectLinksDescription:
      "Explore the AWS implementation and documentation",
  },
]
