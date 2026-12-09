import {
  AppWindow,
  BarChart3,
  BrainCircuit,
  Sparkles,
  type LucideIcon,
} from "lucide-react"

export type Service = {
  slug: string
  number: string
  specialty: "Machine Learning Solutions" | "Generative AI Solutions"
  title: string
  inquirySubject: string
  icon: LucideIcon
  shortDescription: string
  detailCardDescription: string
  description: string
  capabilities: string[]
  process: string[]
  technologies: string[]
  projectSlugs: string[]
  projectInquirySubject?: string
}

export function serviceContactHref(slug: string) {
  return `/?service=${encodeURIComponent(slug)}#contact`
}

export const dataPreparationSlug = "data-analysis-visualization"

export const services: Service[] = [
  {
    slug: "machine-learning",
    number: "01",
    specialty: "Machine Learning Solutions",
    title: "Predictive Models & Classification",
    inquirySubject: "a predictive model",
    icon: BrainCircuit,
    detailCardDescription:
      "If your records show how past cases turned out, a model can use those examples to estimate a value or assign a category to a new case.",
    shortDescription:
      "I train and evaluate models on historical data to answer questions such as which customers are likely to leave or which category a record belongs to.",
    description:
      "You receive sample predictions and an evaluation summary showing how the model performs on records held back from training and where it makes mistakes.",
    capabilities: [
      "Classification and regression",
      "Data preprocessing",
      "Feature engineering",
      "Feature scaling",
      "Model evaluation",
      "Model comparison",
      "Hyperparameter optimization",
    ],
    process: [
      "Understand the problem",
      "Prepare and explore the data",
      "Build and evaluate models",
      "Review model performance and try sample predictions",
    ],
    technologies: ["Python", "Pandas", "NumPy", "Scikit-learn", "Joblib"],
    projectSlugs: ["customer-churn-prediction", "sentiment-analysis"],
    projectInquirySubject: "a prediction project",
  },

  {
    slug: dataPreparationSlug,
    number: "02",
    specialty: "Machine Learning Solutions",
    title: "Data Preparation & Analysis",
    inquirySubject: "help with your data",
    icon: BarChart3,
    detailCardDescription:
      "When two reports disagree, I trace the figures back to the underlying records and check for duplicates, missing entries, and inconsistent categories.",
    shortDescription:
      "I clean and explore data, check which patterns are useful, and identify what the available records can support before modeling begins.",
    description:
      "You receive a cleaned dataset and a findings summary with charts that explain the main patterns, missing values, and gaps in the records.",
    capabilities: [
      "Data cleaning",
      "Missing-value handling",
      "Exploratory data analysis",
      "Data transformation",
      "Trend and category analysis",
      "Data visualization",
      "Business insights",
    ],
    process: [
      "Understand the dataset",
      "Clean and prepare the data",
      "Explore patterns and relationships",
      "Present useful findings",
    ],
    technologies: [
      "Python",
      "Matplotlib",
      "Seaborn",
      "Pandas",
      "NumPy",
      "Jupyter",
    ],
    projectSlugs: ["ecommerce-sales-profitability-analysis"],
    projectInquirySubject: "a data analysis project",
  },

  {
    slug: "generative-ai-rag",
    number: "03",
    specialty: "Generative AI Solutions",
    title: "Document Assistants & RAG",
    inquirySubject: "a document assistant",
    icon: Sparkles,
    detailCardDescription:
      "When an answer is buried in a manual, a reader can ask a question in everyday language. The assistant finds the relevant passage and explains it.",
    shortDescription:
      "I build assistants that search the documents for relevant passages and use them to answer questions about policies, products, or procedures.",
    description:
      "You receive a document assistant built with retrieval-augmented generation (RAG). I test it with sample questions and check its answers against the source passages.",
    capabilities: [
      "RAG workflows",
      "Knowledge-base applications",
      "Information retrieval",
      "Vector-based retrieval",
      "LLM integration",
      "AI assistants",
      "NLP applications",
    ],
    process: [
      "Prepare the knowledge source",
      "Build the retrieval workflow",
      "Connect the generative model",
      "Check sample answers against the source passages",
    ],
    technologies: ["Python", "Gemini", "ChromaDB", "RAG", "Streamlit"],
    projectSlugs: ["agrofarm-ai"],
    projectInquirySubject: "a document assistant",
  },

  {
    slug: "deployment-ml-apis",
    number: "04",
    specialty: "Generative AI Solutions",
    title: "LLM Integration & AI Applications",
    inquirySubject: "AI in your application",
    icon: AppWindow,
    detailCardDescription:
      "If you regularly turn meeting notes into summaries or action items, I can build that step into an application with a consistent output format.",
    shortDescription:
      "I build applications that use a language model for a specific task, such as drafting a support reply from a customer’s message.",
    description:
      "You receive a working AI application tested with example inputs. You can enter your own examples and review how the model responds.",
    capabilities: [
      "Language model integration",
      "Prompt design",
      "Input and output formatting",
      "Streamlit application interfaces",
      "Response evaluation",
    ],
    process: [
      "Choose one task",
      "Define example inputs and expected outputs",
      "Connect the model",
      "Test the application together",
    ],
    technologies: ["Python", "Gemini", "Streamlit"],
    projectSlugs: ["agrofarm-ai"],
  },
]
