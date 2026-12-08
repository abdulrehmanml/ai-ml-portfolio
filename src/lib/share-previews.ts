import type { Metadata } from "next"

export const shareImageSize = { width: 1200, height: 630 }

type Visual =
  | { kind: "portrait" | "screenshot"; file: string }
  | { kind: "service"; slug: string; caption: string }
  | { kind: "metric"; label: string; value: string; caption: string }
  | { kind: "sequence"; label: string; steps: string[] }
  | { kind: "documents" | "churn" }

type SharePreview = {
  image: string
  path: string
  category: string
  title: string
  lines: string[]
  description: string
  alt: string
  caption?: string
  titleSize?: number
  visual: Visual
}

export const sharePreviews: SharePreview[] = [
  {
    image: "abdul-rehman.png",
    path: "/",
    category: "Portfolio",
    title: "Abdul Rehman | Applied AI Developer",
    lines: ["Abdul Rehman", "Applied AI Developer"],
    description: "I build predictive models and document assistants that turn business data and reference material into working AI applications.",
    alt: "Abdul Rehman, Applied AI Developer, alongside his portrait.",
    caption: "Machine learning, language models, and document assistants",
    visual: { kind: "portrait", file: "portraits/abdul-rehman-home.png" },
  },
  {
    image: "about-abdul-rehman.png",
    path: "/about",
    category: "About",
    title: "About Abdul Rehman | Applied AI Developer",
    lines: ["About", "Abdul Rehman"],
    description: "I study Artificial Intelligence and build predictive models and document assistants. Here’s how I test them against real examples.",
    alt: "About Abdul Rehman. His portrait appears beside an introduction to how he builds and tests AI applications.",
    visual: { kind: "portrait", file: "portraits/abdul-rehman-about.png" },
  },
  {
    image: "ai-projects.png",
    path: "/projects",
    category: "Projects",
    title: "Machine Learning & Generative AI Projects | Abdul Rehman",
    lines: ["Machine Learning &", "Generative AI Projects"],
    titleSize: 62,
    description: "Explore the demos and case studies behind a churn predictor, a sentiment classifier, and an agronomy assistant.",
    alt: "Machine Learning & Generative AI Projects, featuring the crop and field advice interface from AgroFarm AI.",
    visual: { kind: "screenshot", file: "projects/agrofarm-ai.png" },
  },
  {
    image: "predictive-models.png",
    path: "/services/machine-learning",
    category: "Service",
    title: "Predictive Models & Classification | Abdul Rehman",
    lines: ["Predictive Models", "& Classification"],
    description: "Predict a value or classify a new record. See sample predictions and how the model performs on held-out data.",
    alt: "Predictive Models & Classification. A brain circuit illustrates model training and evaluation.",
    visual: { kind: "service", slug: "machine-learning", caption: "Model evaluation" },
  },
  {
    image: "data-preparation.png",
    path: "/services/data-analysis-visualization",
    category: "Service",
    title: "Data Preparation & Analysis | Abdul Rehman",
    lines: ["Data Preparation", "& Analysis"],
    description: "Turn raw records into a clean dataset, with charts that reveal patterns and show where information is missing.",
    alt: "Data Preparation & Analysis. A bar chart represents exploratory analysis of a cleaned dataset.",
    visual: { kind: "service", slug: "data-analysis-visualization", caption: "Exploratory analysis" },
  },
  {
    image: "llm-applications.png",
    path: "/services/deployment-ml-apis",
    category: "Service",
    title: "LLM Integration & AI Applications | Abdul Rehman",
    lines: ["LLM Integration", "& AI Applications"],
    description: "Build a language model into a focused application, from drafting support replies to extracting action items from notes.",
    alt: "LLM Integration & AI Applications. An application window represents a task-specific language model interface.",
    visual: { kind: "service", slug: "deployment-ml-apis", caption: "Task-specific apps" },
  },
  {
    image: "document-assistants.png",
    path: "/services/generative-ai-rag",
    category: "Service",
    title: "Document Assistants & RAG | Abdul Rehman",
    lines: ["Document", "Assistants & RAG"],
    description: "Ask questions about your documents and get answers grounded in relevant passages.",
    alt: "Document Assistants & RAG by Abdul Rehman. An illustration highlights a source passage in a document.",
    visual: { kind: "documents" },
  },
  {
    image: "customer-churn.png",
    path: "/projects/customer-churn-prediction",
    category: "Case study",
    title: "Customer Churn Prediction | Abdul Rehman",
    lines: ["Customer Churn", "Prediction"],
    description: "On the held-out test set, the model flagged 210 of 281 customers who left. Explore the evaluation and try the prediction app.",
    alt: "Customer Churn Prediction by Abdul Rehman. The model flagged 210 of 281 customers who left in the held-out test set.",
    caption: "Predicting churn from customer, contract, and billing data",
    visual: { kind: "churn" },
  },
  {
    image: "sentiment-analysis.png",
    path: "/projects/sentiment-analysis",
    category: "Case study",
    title: "Sentiment Analysis App | Abdul Rehman",
    lines: ["Sentiment", "Analysis App"],
    description: "A TF-IDF classifier identified positive, neutral, and negative sentiment with 84.18% accuracy on a separate labeled dataset.",
    caption: "Classifying social-media text as positive, neutral, or negative",
    alt: "Sentiment Analysis App. The classifier achieved 84.18% accuracy on a separate labeled dataset.",
    visual: { kind: "metric", label: "SENTIMENT CLASSIFICATION", value: "84.18%", caption: "accuracy on a separate labeled dataset" },
  },
  {
    image: "agrofarm-ai.png",
    path: "/projects/agrofarm-ai",
    category: "Case study",
    title: "AgroFarm AI – RAG Agronomy Assistant | Abdul Rehman",
    lines: ["AgroFarm AI", "Agronomy Assistant"],
    titleSize: 66,
    description: "AgroFarm AI retrieves agricultural references to answer crop questions. Growers can accept or reject field recommendations and revisit each decision.",
    caption: "A RAG assistant that answers crop questions and keeps a record of field decisions",
    alt: "AgroFarm AI. Growers review a recommendation, accept or reject it, and can revisit the saved decision.",
    visual: { kind: "sequence", label: "FIELD DECISION LOG", steps: ["Recommendation", "Accept or reject", "Decision recorded"] },
  },
  {
    image: "sales-profitability.png",
    path: "/projects/ecommerce-sales-profitability-analysis",
    category: "Case study",
    title: "E-Commerce Sales & Profitability Analysis | Abdul Rehman",
    lines: ["E-Commerce Sales", "& Profitability Analysis"],
    titleSize: 61,
    description: "The dataset had a 12.56% overall profit margin, yet Philadelphia and Houston both recorded losses despite high sales.",
    caption: "Philadelphia and Houston recorded losses despite high sales",
    alt: "E-Commerce Sales & Profitability Analysis. Overall profit margin was 12.56%, while Philadelphia and Houston recorded losses.",
    visual: { kind: "metric", label: "SALES ANALYSIS", value: "12.56%", caption: "overall profit margin across the dataset" },
  },
  {
    image: "aws-web-hosting.png",
    path: "/projects/aws-secure-web-hosting-infrastructure",
    category: "Case study",
    title: "AWS Secure Web Hosting Infrastructure | Abdul Rehman",
    lines: ["AWS Secure", "Web Hosting", "Infrastructure"],
    titleSize: 65,
    description: "A public Nginx server on EC2 uses temporary credentials from an IAM role to reach a private S3 bucket.",
    alt: "AWS Secure Web Hosting Infrastructure. The EC2 web server accesses a private S3 bucket through its IAM role.",
    visual: { kind: "sequence", label: "STORAGE ACCESS", steps: ["EC2 web server", "IAM role", "Private S3 bucket"] },
  },
]

export function shareMetadata(path: string): Pick<Metadata, "openGraph" | "twitter"> {
  const preview = sharePreviews.find((item) => item.path === path)
  if (!preview) return {}

  const { title, description, alt } = preview
  const image = { url: `/share-images/${preview.image}`, alt, ...shareImageSize }

  return {
    openGraph: {
      type: "website",
      locale: "en_PK",
      siteName: "Abdul Rehman Portfolio",
      title,
      description,
      url: path,
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  }
}
