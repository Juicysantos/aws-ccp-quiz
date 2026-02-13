const QUESTIONS_DATA = [
  {
    "id": 1,
    "domain": "Cloud Concepts",
    "question": "Which statement best describes the AWS Shared Responsibility Model?",
    "answers": [
      "AWS is responsible for security in the cloud, and customers are responsible for security of the cloud",
      "AWS and customers share all security responsibilities equally",
      "AWS is responsible for security of the cloud, and customers are responsible for security in the cloud",
      "Customers are responsible for all security controls in AWS"
    ],
    "correctIndex": 2,
    "explanation": "AWS is responsible for security 'of' the cloud (infrastructure). Customers are responsible for security 'in' the cloud (data, IAM, configurations)."
  },
  {
    "id": 2,
    "domain": "Compute",
    "question": "Which AWS service provides resizable compute capacity in the cloud?",
    "answers": [
      "Amazon S3",
      "Amazon EC2",
      "Amazon RDS",
      "Amazon DynamoDB"
    ],
    "correctIndex": 1,
    "explanation": "Amazon EC2 provides scalable virtual servers in the cloud."
  },
  {
    "id": 3,
    "domain": "Compute",
    "question": "Which option best compares EC2, containers, and serverless computing?",
    "answers": [
      "EC2 requires no server management, unlike Lambda",
      "Containers always cost more than EC2",
      "Lambda removes the need to manage servers entirely",
      "Fargate requires you to manage EC2 instances"
    ],
    "correctIndex": 2,
    "explanation": "AWS Lambda is serverless and removes the need to provision or manage servers."
  },
  {
    "id": 4,
    "domain": "Compute",
    "question": "Which AWS service allows you to run containers without managing servers or clusters?",
    "answers": [
      "Amazon EC2",
      "Amazon ECS on EC2",
      "AWS Lambda",
      "AWS Fargate"
    ],
    "correctIndex": 3,
    "explanation": "AWS Fargate runs containers without requiring server or cluster management."
  },
  {
    "id": 5,
    "domain": "Networking",
    "question": "Which component controls inbound and outbound traffic at the instance level in a VPC?",
    "answers": [
      "Network ACL",
      "Route Table",
      "Security Group",
      "Internet Gateway"
    ],
    "correctIndex": 2,
    "explanation": "Security Groups control traffic at the instance level and are stateful."
  },
  {
    "id": 6,
    "domain": "Networking",
    "question": "What is the purpose of a route table in an Amazon VPC?",
    "answers": [
      "To filter traffic entering the subnet",
      "To define encryption rules",
      "To determine where network traffic is directed",
      "To store IP addresses"
    ],
    "correctIndex": 2,
    "explanation": "Route tables define how traffic is routed within a VPC."
  },
  {
    "id": 7,
    "domain": "Storage",
    "question": "Which AWS storage service is best suited for object storage?",
    "answers": [
      "Amazon EBS",
      "Amazon EFS",
      "Amazon S3",
      "Amazon FSx"
    ],
    "correctIndex": 2,
    "explanation": "Amazon S3 provides scalable object storage."
  },
  {
    "id": 8,
    "domain": "Databases",
    "question": "Which AWS database service is a fully managed NoSQL key-value database?",
    "answers": [
      "Amazon Aurora",
      "Amazon RDS",
      "Amazon Redshift",
      "Amazon DynamoDB"
    ],
    "correctIndex": 3,
    "explanation": "Amazon DynamoDB is a managed NoSQL key-value and document database."
  },
  {
    "id": 9,
    "domain": "Monitoring",
    "question": "Which AWS service is used for monitoring metrics and setting alarms?",
    "answers": [
      "AWS CloudTrail",
      "Amazon CloudWatch",
      "AWS Config",
      "AWS Trusted Advisor"
    ],
    "correctIndex": 1,
    "explanation": "Amazon CloudWatch monitors metrics and allows alarm configuration."
  },
  {
    "id": 10,
    "domain": "Cloud Concepts",
    "question": "Which AWS value proposition allows customers to increase or decrease resources automatically based on demand?",
    "answers": [
      "Agility",
      "Cost optimization",
      "Elasticity",
      "Security"
    ],
    "correctIndex": 2,
    "explanation": "Elasticity enables automatic scaling based on demand."
  },
  {
    "id": 11,
    "domain": "Pricing & Billing",
    "question": "Which AWS pricing model allows customers to pay only for compute time consumed without long-term commitments?",
    "answers": [
      "Reserved Instances",
      "Savings Plans",
      "On-Demand pricing",
      "Spot Instances"
    ],
    "correctIndex": 2,
    "explanation": "On-Demand pricing allows customers to pay only for the compute capacity they use."
  },
  {
    "id": 12,
    "domain": "Pricing & Billing",
    "question": "Which AWS tool helps estimate costs before deploying resources?",
    "answers": [
      "AWS Cost Explorer",
      "AWS Pricing Calculator",
      "AWS Budgets",
      "AWS Trusted Advisor"
    ],
    "correctIndex": 1,
    "explanation": "AWS Pricing Calculator estimates costs prior to deployment."
  },
  {
    "id": 13,
    "domain": "Pricing & Billing",
    "question": "Which AWS service provides detailed historical spending and usage trends?",
    "answers": [
      "AWS Budgets",
      "AWS Pricing Calculator",
      "AWS Cost Explorer",
      "AWS Organizations"
    ],
    "correctIndex": 2,
    "explanation": "AWS Cost Explorer visualizes historical spending and usage trends."
  },
  {
    "id": 14,
    "domain": "Cloud Concepts",
    "question": "Which statement best describes the AWS Free Tier?",
    "answers": [
      "It provides unlimited free access to all services",
      "It allows customers to test services free for a limited time or usage amount",
      "It applies only to enterprise customers",
      "It requires a paid support plan"
    ],
    "correctIndex": 1,
    "explanation": "AWS Free Tier offers limited free usage for certain services and durations."
  },
  {
    "id": 15,
    "domain": "Cloud Concepts",
    "question": "Which cloud benefit allows customers to trade capital expense (CapEx) for operational expense (OpEx)?",
    "answers": [
      "Elasticity",
      "Global reach",
      "Pay-as-you-go pricing",
      "High availability"
    ],
    "correctIndex": 2,
    "explanation": "Pay-as-you-go pricing shifts CapEx to variable OpEx."
  },
  {
    "id": 16,
    "domain": "Cloud Concepts",
    "question": "What is virtualization in AWS?",
    "answers": [
      "Encrypting data at rest",
      "Running multiple virtual machines on a single physical server",
      "Automatic scaling",
      "Network isolation"
    ],
    "correctIndex": 1,
    "explanation": "Virtualization enables multiple virtual machines to run on one physical server."
  },
  {
    "id": 17,
    "domain": "Compute",
    "question": "Which component is primarily responsible for creating and running virtual machines?",
    "answers": [
      "Amazon VPC",
      "Hypervisor",
      "Amazon S3",
      "AWS IAM"
    ],
    "correctIndex": 1,
    "explanation": "A hypervisor enables multiple virtual machines on physical hardware."
  },
  {
    "id": 18,
    "domain": "Security & Compliance",
    "question": "Which action is a customer responsibility under the Shared Responsibility Model?",
    "answers": [
      "Physical security of data centers",
      "Patching AWS infrastructure",
      "Managing IAM users and permissions",
      "Maintaining global network availability"
    ],
    "correctIndex": 2,
    "explanation": "Customers manage IAM users, permissions, and configurations."
  },
  {
    "id": 19,
    "domain": "Security & Compliance",
    "question": "What is the AWS root user best practice?",
    "answers": [
      "Use root daily",
      "Share root credentials",
      "Enable MFA and restrict root usage",
      "Delete the root account"
    ],
    "correctIndex": 2,
    "explanation": "Enable MFA and avoid using root except when necessary."
  },
  {
    "id": 20,
    "domain": "Networking",
    "question": "Which AWS service creates a logically isolated virtual network?",
    "answers": [
      "AWS Direct Connect",
      "Amazon Route 53",
      "Amazon VPC",
      "Elastic Load Balancing"
    ],
    "correctIndex": 2,
    "explanation": "Amazon VPC enables logically isolated networks in AWS."
  },
  {
    "id": 21,
    "domain": "Security & Compliance",
    "question": "What is a key benefit of AWS cloud security?",
    "answers": [
      "AWS removes all security responsibility from customers",
      "AWS provides built-in tools and certifications for compliance",
      "Security is only for enterprise customers",
      "Security applies only to compute services"
    ],
    "correctIndex": 1,
    "explanation": "AWS provides compliance certifications and security services to support regulatory needs."
  },
  {
    "id": 22,
    "domain": "Networking",
    "question": "Which statement describes the difference between NACLs and Security Groups?",
    "answers": [
      "NACLs are stateful, Security Groups are stateless",
      "NACLs operate at the instance level",
      "Security Groups automatically allow return traffic",
      "Security Groups apply to subnets"
    ],
    "correctIndex": 2,
    "explanation": "Security Groups are stateful and allow return traffic automatically."
  },
  {
    "id": 23,
    "domain": "Security & Compliance",
    "question": "What is the primary purpose of AWS WAF?",
    "answers": [
      "Protect EC2 from malware",
      "Manage encryption keys",
      "Filter and monitor HTTP/HTTPS traffic",
      "Control IAM permissions"
    ],
    "correctIndex": 2,
    "explanation": "AWS WAF filters malicious HTTP/HTTPS traffic."
  },
  {
    "id": 24,
    "domain": "Security & Compliance",
    "question": "What benefit does AWS Shield Advanced provide over Shield Standard?",
    "answers": [
      "Free DDoS protection",
      "Protection only for CloudFront",
      "Access to AWS DDoS Response Team",
      "Automatic encryption"
    ],
    "correctIndex": 2,
    "explanation": "Shield Advanced provides access to the AWS DDoS Response Team."
  },
  {
    "id": 25,
    "domain": "Security & Compliance",
    "question": "Amazon GuardDuty is best described as which type of service?",
    "answers": [
      "Network firewall",
      "Threat detection and monitoring",
      "Identity management",
      "Encryption storage"
    ],
    "correctIndex": 1,
    "explanation": "GuardDuty provides intelligent threat detection."
  },
  {
    "id": 26,
    "domain": "Security & Compliance",
    "question": "What is the main purpose of AWS KMS?",
    "answers": [
      "Manage IAM users",
      "Create and control encryption keys",
      "Detect threats",
      "Manage compliance reports"
    ],
    "correctIndex": 1,
    "explanation": "AWS KMS manages encryption keys."
  },
  {
    "id": 27,
    "domain": "Security & Compliance",
    "question": "Which documents are accessible using AWS Artifact?",
    "answers": [
      "Application logs",
      "Billing invoices only",
      "Compliance and audit reports",
      "IAM logs"
    ],
    "correctIndex": 2,
    "explanation": "AWS Artifact provides compliance documentation and audit reports."
  },
  {
    "id": 28,
    "domain": "Security & Compliance",
    "question": "What is the purpose of the CSA CAIQ?",
    "answers": [
      "Provide pricing estimates",
      "Assess cloud provider security controls",
      "Automate audits",
      "Configure encryption"
    ],
    "correctIndex": 1,
    "explanation": "The CAIQ assesses cloud provider security controls."
  },
  {
    "id": 29,
    "domain": "Security & Compliance",
    "question": "Why are IAM roles more secure than long-term access keys?",
    "answers": [
      "They eliminate permissions",
      "They provide permanent credentials",
      "They use temporary credentials",
      "They only work with EC2"
    ],
    "correctIndex": 2,
    "explanation": "IAM roles use temporary security credentials."
  },
  {
    "id": 30,
    "domain": "Security & Compliance",
    "question": "Which AWS service is best for authenticating mobile or web application users?",
    "answers": [
      "AWS SSO",
      "AWS Cognito",
      "AWS IAM",
      "AWS Directory Service"
    ],
    "correctIndex": 1,
    "explanation": "AWS Cognito provides authentication for web and mobile apps."
  },
  {
    "id": 31,
    "domain": "Compute",
    "question": "Which AWS service allows you to launch and manage virtual servers?",
    "answers": [
      "Amazon S3",
      "Amazon EC2",
      "Amazon RDS",
      "AWS Lambda"
    ],
    "correctIndex": 1,
    "explanation": "Amazon EC2 provides virtual servers in the cloud."
  },
  {
    "id": 32,
    "domain": "Compute",
    "question": "How do you typically connect to a Windows EC2 instance?",
    "answers": [
      "SSH",
      "RDP using Administrator password",
      "AWS CLI only",
      "FTP"
    ],
    "correctIndex": 1,
    "explanation": "Windows EC2 instances are accessed using RDP."
  },
  {
    "id": 33,
    "domain": "Networking",
    "question": "What is the main purpose of Elastic Load Balancing?",
    "answers": [
      "Store files",
      "Distribute incoming traffic across targets",
      "Encrypt data",
      "Monitor billing"
    ],
    "correctIndex": 1,
    "explanation": "ELB distributes traffic across multiple targets."
  },
  {
    "id": 34,
    "domain": "Compute",
    "question": "What is the primary benefit of Auto Scaling?",
    "answers": [
      "Automatic backup",
      "Automatically add/remove instances based on demand",
      "Encrypt traffic",
      "Create static IP addresses"
    ],
    "correctIndex": 1,
    "explanation": "Auto Scaling adjusts EC2 capacity automatically."
  },
  {
    "id": 35,
    "domain": "Compute",
    "question": "Why are ELB and Auto Scaling often used together?",
    "answers": [
      "Reduce storage costs",
      "Improve availability and scalability",
      "Create databases",
      "Manage IAM users"
    ],
    "correctIndex": 1,
    "explanation": "Together they improve resilience and scalability."
  },
  {
    "id": 36,
    "domain": "Storage",
    "question": "What is Amazon EBS primarily used for?",
    "answers": [
      "Object storage",
      "Block storage for EC2",
      "Serverless compute",
      "DNS management"
    ],
    "correctIndex": 1,
    "explanation": "Amazon EBS provides persistent block storage for EC2."
  },
  {
    "id": 37,
    "domain": "Storage",
    "question": "Which statement best describes Amazon S3?",
    "answers": [
      "Block storage",
      "Managed relational database",
      "Scalable object storage",
      "Traffic distribution"
    ],
    "correctIndex": 2,
    "explanation": "Amazon S3 is scalable object storage."
  },
  {
    "id": 38,
    "domain": "Cloud Concepts",
    "question": "Why is JSON commonly used in AWS services such as CloudFormation?",
    "answers": [
      "Create virtual machines",
      "Lightweight format for data and configuration templates",
      "Encrypt data",
      "Provide networking rules"
    ],
    "correctIndex": 1,
    "explanation": "JSON is lightweight and commonly used for configuration templates."
  },
  {
    "id": 39,
    "domain": "Infrastructure as Code",
    "question": "What is the main purpose of AWS CloudFormation?",
    "answers": [
      "Monitor performance",
      "Create infrastructure manually",
      "Automate infrastructure deployment using templates",
      "Manage billing"
    ],
    "correctIndex": 2,
    "explanation": "CloudFormation automates infrastructure deployment using templates."
  },
  {
    "id": 40,
    "domain": "Networking",
    "question": "What is the main purpose of Amazon CloudFront?",
    "answers": [
      "Manage permissions",
      "Provide global content delivery with low latency",
      "Run containers",
      "Provide block storage"
    ],
    "correctIndex": 1,
    "explanation": "Amazon CloudFront is a content delivery network (CDN) service."
  }
];
