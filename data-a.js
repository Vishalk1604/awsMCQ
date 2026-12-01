/* AWS CSE3015 revision – question bank part A (modules 1–6)
   Q(question, options, answerIndex | [indexes for multi-select], explanation) */
window.MODULES = [];
window.Q = (q, o, a, e) => ({ q, o, a, e });

/* ---------------- MODULE 1 ---------------- */
MODULES.push({
  id: 1,
  title: "Cloud Computing Foundation & Essential Characteristics",
  short: "Cloud basics, 5 characteristics, 6 advantages, CLF-C02",
  theory: `
<h3>What is cloud computing?</h3>
<p><b>Cloud computing</b> is the <b>on-demand delivery</b> of compute power, databases, storage, applications and other IT resources <b>over the internet</b> with <b>pay-as-you-go pricing</b>. You stop thinking of infrastructure as hardware and start treating it as software – provisioned in minutes and released when not needed.</p>
<div class="callout"><b>Traditional (on-premises):</b> buy servers up-front, guess capacity, wait weeks for hardware, pay for idle capacity.<br><b>Cloud:</b> no up-front cost, provision in minutes, scale up/down, pay only for what you use.</div>

<h3>NIST – five essential characteristics</h3>
<table>
<tr><th>Characteristic</th><th>Meaning</th></tr>
<tr><td>On-demand self-service</td><td>Provision resources yourself (console/API) without human interaction with the provider.</td></tr>
<tr><td>Broad network access</td><td>Available over the network via standard devices – phones, laptops, workstations.</td></tr>
<tr><td>Resource pooling</td><td>Provider's resources are pooled to serve many customers (multi-tenant); you don't control exact physical location.</td></tr>
<tr><td>Rapid elasticity</td><td>Capacity scales out and in quickly, often automatically – appears unlimited.</td></tr>
<tr><td>Measured service</td><td>Usage is metered, monitored and billed (like electricity) – transparency for provider and consumer.</td></tr>
</table>
<p class="tip">Memory trick: <b>"O-B-R-R-M"</b> – <i>On-demand, Broad, Resource pooling, Rapid elasticity, Measured</i>.</p>

<h3>Six advantages of cloud computing (AWS)</h3>
<ol>
<li><b>Trade fixed (capital) expense for variable expense</b> – CapEx → OpEx; pay only when you consume.</li>
<li><b>Benefit from massive economies of scale</b> – AWS aggregates usage from hundreds of thousands of customers → lower pay-as-you-go prices.</li>
<li><b>Stop guessing capacity</b> – no over-provisioning (idle servers) or under-provisioning (outages); scale with demand.</li>
<li><b>Increase speed and agility</b> – resources in minutes, cheap to experiment and innovate.</li>
<li><b>Stop spending money running and maintaining data centers</b> – focus on customers, not racking, stacking and powering servers.</li>
<li><b>Go global in minutes</b> – deploy in multiple Regions worldwide for lower latency.</li>
</ol>

<h3>Course objectives (Cloud Foundations)</h3>
<ul><li>Define the AWS Cloud and its value proposition, pricing philosophy and global infrastructure.</li>
<li>Explain the Shared Responsibility Model and core security services.</li>
<li>Identify and use core compute, storage, networking and database services.</li>
<li>Prepare for the AWS Certified Cloud Practitioner exam.</li></ul>

<h3>CLF-C02 exam overview</h3>
<table>
<tr><td>Questions</td><td>65 (50 scored + 15 unscored)</td></tr>
<tr><td>Time</td><td>90 minutes</td></tr>
<tr><td>Format</td><td>Multiple choice (1 correct of 4) and multiple response (2+ correct of 5+)</td></tr>
<tr><td>Score</td><td>Scaled 100–1000, <b>pass = 700</b></td></tr>
<tr><td>Cost</td><td>USD 100</td></tr>
</table>
<table>
<tr><th>Domain</th><th>Weight</th></tr>
<tr><td>1. Cloud Concepts</td><td>24%</td></tr>
<tr><td>2. Security and Compliance</td><td>30%</td></tr>
<tr><td>3. Cloud Technology and Services</td><td>34%</td></tr>
<tr><td>4. Billing, Pricing and Support</td><td>12%</td></tr>
</table>`,
  qs: [
    Q("Which statement BEST defines cloud computing?",
      ["Renting a fixed rack in a colocation facility on a 3-year contract", "On-demand delivery of IT resources over the internet with pay-as-you-go pricing", "Buying servers and installing virtualization software in your own data center", "Outsourcing all IT staff to a managed service provider"], 1,
      "AWS defines cloud computing as the on-demand delivery of compute, storage, databases, applications and other IT resources through the internet with pay-as-you-go pricing."),
    Q("Which of the following is NOT one of the five essential characteristics of cloud computing defined by NIST?",
      ["On-demand self-service", "Resource pooling", "Measured service", "Long-term fixed-capacity contracts"], 3,
      "NIST's five characteristics are on-demand self-service, broad network access, resource pooling, rapid elasticity and measured service. Long-term fixed contracts are the opposite of cloud."),
    Q("A developer launches servers from a web portal at 2 AM without contacting anyone at the provider. Which characteristic is this?",
      ["Broad network access", "On-demand self-service", "Resource pooling", "Measured service"], 1,
      "On-demand self-service means a consumer can provision capabilities automatically, without requiring human interaction with the provider."),
    Q("The provider serves many customers from the same physical hardware, dynamically assigning resources according to demand. Which characteristic is this?",
      ["Resource pooling", "Rapid elasticity", "Broad network access", "Measured service"], 0,
      "Resource pooling is the multi-tenant model – resources are pooled and dynamically assigned, and the customer generally has no control over the exact location."),
    Q("Cloud usage is metered and you receive a bill for exactly what you consumed, similar to an electricity bill. Which characteristic is this?",
      ["On-demand self-service", "Resource pooling", "Measured service", "Rapid elasticity"], 2,
      "Measured service: resource usage is monitored, controlled and reported, providing transparency for both provider and consumer."),
    Q("A news site automatically adds servers during a viral story and removes them when traffic drops, with no manual action. Which concept is demonstrated?",
      ["Elasticity", "Global reach", "Economies of scale", "High availability"], 0,
      "Rapid elasticity – capacity scales out and in automatically to match demand. (Practice question adapted from CertSafari.)"),
    Q("Employees access the same cloud application from phones, tablets and laptops over the internet. Which characteristic is this?",
      ["Resource pooling", "Broad network access", "Measured service", "On-demand self-service"], 1,
      "Broad network access – capabilities are available over the network through standard mechanisms used by heterogeneous client platforms."),
    Q("Instead of buying servers up-front, a company now pays only when it consumes resources. Which advantage of cloud computing is this?",
      ["Go global in minutes", "Trade fixed expense for variable expense", "Increase speed and agility", "Stop guessing capacity"], 1,
      "Trading capital (fixed) expense for variable (operational) expense means you pay only for what you use instead of investing heavily in data centers up-front."),
    Q("AWS can offer lower pay-as-you-go prices because usage from hundreds of thousands of customers is aggregated. Which advantage is this?",
      ["Benefit from massive economies of scale", "Increase speed and agility", "Go global in minutes", "Trade fixed for variable expense"], 0,
      "Economies of scale: because AWS buys and operates at huge scale, it achieves lower variable costs and passes savings to customers."),
    Q("A hospital bought servers sized for flu-season peak load, and they sit idle about 80% of the year. Which cloud advantage directly solves this problem?",
      ["Go global in minutes", "Benefit from massive economies of scale", "Stop guessing capacity", "Stop spending money on data centers"], 2,
      "Over-provisioning for peak wastes money. 'Stop guessing capacity' – in the cloud you scale up for peaks and down afterwards. (Adapted from CertSafari.)"),
    Q("A startup can deploy its application in Regions across Asia, Europe and America with a few clicks. Which advantage is this?",
      ["Increase speed and agility", "Go global in minutes", "Resource pooling", "Measured service"], 1,
      "Go global in minutes – deploy in multiple AWS Regions worldwide to provide lower latency and a better experience at minimal cost."),
    Q("New IT resources are available in minutes instead of weeks, so the cost and time to experiment are much lower. Which advantage is this?",
      ["Increase speed and agility", "Stop guessing capacity", "Economies of scale", "Go global in minutes"], 0,
      "Speed and agility – developers get resources in minutes, enabling fast experimentation and innovation."),
    Q("A company wants its engineers to focus on its customers rather than racking, stacking and powering servers. Which advantage fits?",
      ["Go global in minutes", "Stop spending money running and maintaining data centers", "Trade fixed expense for variable expense", "Measured service"], 1,
      "Letting AWS handle the heavy lifting of data centers lets you focus on projects that differentiate your business."),
    Q("What is the passing score for the AWS Certified Cloud Practitioner (CLF-C02) exam?",
      ["500 out of 1000", "650 out of 1000", "700 out of 1000", "750 out of 1000"], 2,
      "CLF-C02 is scored on a scale of 100–1000 and the minimum passing score is 700."),
    Q("Which CLF-C02 domain carries the HIGHEST weighting?",
      ["Cloud Concepts", "Security and Compliance", "Cloud Technology and Services", "Billing, Pricing and Support"], 2,
      "Cloud Technology and Services is 34%, Security & Compliance 30%, Cloud Concepts 24%, Billing/Pricing/Support 12%."),
    Q("How many questions are on the CLF-C02 exam and how long do you have?",
      ["50 questions, 60 minutes", "65 questions, 90 minutes", "75 questions, 120 minutes", "65 questions, 130 minutes"], 1,
      "CLF-C02 has 65 questions (50 scored, 15 unscored) and a 90-minute time limit."),
    Q("Choose TWO question formats used on the CLF-C02 exam.",
      ["Multiple choice (one correct answer)", "Hands-on lab tasks", "Multiple response (two or more correct answers)", "Essay questions", "Fill in the blank"], [0, 2],
      "CLF-C02 uses only multiple choice and multiple response questions. Unanswered questions are scored as incorrect, so always guess."),
  ]
});

/* ---------------- MODULE 2 ---------------- */
MODULES.push({
  id: 2,
  title: "AWS Architecture Overview & Ways to Access AWS",
  short: "Console, CLI, SDKs, CloudShell, Shared Responsibility",
  theory: `
<h3>What is AWS?</h3>
<p>Amazon Web Services is a secure cloud platform offering <b>200+ fully featured services</b> (compute, storage, databases, networking, analytics, ML, security…) from data centers worldwide. Every action in AWS is ultimately an <b>API call</b>.</p>

<h3>Three ways to access AWS</h3>
<table>
<tr><th>Method</th><th>What it is</th><th>Use when</th></tr>
<tr><td><b>AWS Management Console</b></td><td>Web-based graphical interface</td><td>Learning, one-off tasks, visual monitoring</td></tr>
<tr><td><b>AWS CLI</b></td><td>Unified command-line tool (e.g. <code>aws s3 ls</code>, <code>aws ec2 describe-instances</code>)</td><td>Scripting & automation from a terminal</td></tr>
<tr><td><b>AWS SDKs</b></td><td>Libraries for Python (Boto3), Java, JavaScript, .NET, Go, PHP, Ruby, C++…</td><td>Calling AWS from inside your application code</td></tr>
</table>
<p>CLI and SDKs use <b>programmatic credentials</b>: an <b>access key ID + secret access key</b> (or temporary credentials from a role). The console uses a username/password (+ MFA).</p>

<h3>Console Home & Region selector</h3>
<ul>
<li><b>Console Home</b> – customizable landing page with widgets: <i>Recently visited</i>, <i>AWS Health</i>, <i>Cost and usage</i>, <i>Welcome to AWS</i>, plus the unified search bar.</li>
<li><b>Region selector</b> (top-right) – chooses the Region where you create/view resources. If you "can't find" an instance, you are probably in the wrong Region!</li>
<li>Global services (e.g. <b>IAM</b>, Route 53, CloudFront) show <b>Global</b> instead of a Region.</li>
</ul>

<h3>AWS CloudShell</h3>
<ul>
<li>Browser-based shell launched from the console – <b>pre-authenticated</b> with your console credentials.</li>
<li>AWS CLI, Python, Node.js, git etc. pre-installed; Bash, PowerShell, Z shell.</li>
<li><b>1 GB persistent storage</b> in your home directory per Region; no additional charge.</li>
</ul>

<h3>Shared Responsibility Model</h3>
<div class="two">
<div class="callout"><b>AWS – security OF the cloud</b><br>Physical data centers, hardware, global network, Regions/AZs/edge, host OS & virtualization layer, managed-service software.</div>
<div class="callout"><b>Customer – security IN the cloud</b><br>Customer data, IAM (users, permissions), guest OS patching (EC2), applications, security group/firewall configuration, encryption choices (client- & server-side), network traffic protection.</div>
</div>
<ul>
<li><b>Shared controls</b>: patch management, configuration management, awareness & training (each party for its own layer).</li>
<li>The more <b>managed</b> the service, the less the customer manages: EC2 (IaaS) → you patch the OS; RDS → AWS patches DB engine & OS; Lambda/S3 → AWS manages the platform, you manage data & access.</li>
</ul>`,
  qs: [
    Q("Which AWS access method provides a web-based graphical user interface?",
      ["AWS CLI", "AWS SDK", "AWS Management Console", "AWS CloudFormation"], 2,
      "The Management Console is the browser-based GUI. CLI is command-line, SDKs are code libraries."),
    Q("A developer wants their Python application to upload files to Amazon S3. What should they use?",
      ["AWS Management Console", "AWS SDK for Python (Boto3)", "AWS CloudShell only", "Amazon CloudFront"], 1,
      "SDKs let applications call AWS APIs from code. Boto3 is the AWS SDK for Python."),
    Q("An administrator wants to automate daily tasks with shell scripts run from a terminal. Which tool is BEST?",
      ["AWS CLI", "AWS Management Console", "Console Home widgets", "AWS Artifact"], 0,
      "The AWS CLI is a unified tool to control multiple AWS services from the command line and automate them through scripts."),
    Q("Which credentials are required to use the AWS CLI or SDK with an IAM user?",
      ["Username and password", "Access key ID and secret access key", "Key pair (.pem file)", "MFA device only"], 1,
      "Programmatic access uses an access key ID and secret access key (or temporary role credentials). A .pem key pair is for SSH into EC2."),
    Q("Which statement about AWS CloudShell is TRUE?",
      ["It requires installing the AWS CLI on your laptop", "It is a browser-based, pre-authenticated shell with the AWS CLI pre-installed", "It costs extra per hour of use", "It can only be used in the us-east-1 Region"], 1,
      "CloudShell runs in the browser from the console, is pre-authenticated with your credentials, has common tools installed, gives 1 GB persistent storage per Region and has no additional charge."),
    Q("A student launched an EC2 instance in the Mumbai Region but today the EC2 console shows no instances. What is the MOST likely reason?",
      ["The instance was deleted automatically", "The console's Region selector is set to a different Region", "EC2 instances are hidden after 24 hours", "The student must use the CLI to see instances"], 1,
      "Most resources are Regional. The console shows resources of the Region selected in the Region selector (top-right)."),
    Q("Which service shows 'Global' in the console Region selector because it is not tied to a single Region?",
      ["Amazon EC2", "AWS IAM", "Amazon EBS", "Amazon RDS"], 1,
      "IAM is a global service – users, groups and roles apply across all Regions."),
    Q("Under the Shared Responsibility Model, who is responsible for patching the guest operating system on an Amazon EC2 instance?",
      ["AWS", "The customer", "Both equally", "The AMI vendor"], 1,
      "EC2 is IaaS: the customer manages the guest OS (updates and patches), applications and security group configuration."),
    Q("Which is an AWS responsibility under the Shared Responsibility Model?",
      ["Configuring security groups", "Encrypting customer data", "Physical security of data centers", "Managing IAM user permissions"], 2,
      "AWS is responsible for security OF the cloud – facilities, hardware, network and virtualization infrastructure."),
    Q("Which of the following is a SHARED control between AWS and the customer?",
      ["Physical and environmental controls", "Patch management", "Customer data classification", "Data center access logs"], 1,
      "Patch management, configuration management and awareness & training are shared: AWS patches infrastructure, customers patch their guest OS and apps."),
    Q("Choose TWO customer responsibilities when using Amazon EC2.",
      ["Network infrastructure", "Maintaining the AMIs/guest OS they use", "Virtualization layer", "Physical hardware", "Security group and configuration settings"], [1, 4],
      "Customers own the guest OS, AMIs, applications and configuration like security groups. AWS owns the network, hardware and hypervisor. (Adapted from Whizlabs.)"),
    Q("For Amazon RDS, who is responsible for patching the database engine software?",
      ["The customer", "AWS", "A third-party DBA", "Nobody – it is never patched"], 1,
      "RDS is a managed service – AWS handles OS and DB engine patching. The customer manages data, users, and settings like security groups."),
    Q("'Security OF the cloud' refers to:",
      ["Customers encrypting their own data", "AWS protecting the infrastructure that runs all AWS services", "Customers configuring firewalls", "Third-party auditors reviewing applications"], 1,
      "Security OF the cloud = AWS's job (infrastructure). Security IN the cloud = customer's job (what you put and configure in the cloud)."),
    Q("What is AWS Console Home?",
      ["A command-line tool", "A customizable landing page with widgets such as Recently visited, AWS Health and Cost and usage", "A billing-only dashboard", "A mobile app for SSH"], 1,
      "Console Home is the first page after sign-in; you can add, remove and rearrange widgets."),
    Q("A team needs to launch a single test EC2 instance one time with the least preparation. Which access method is MOST suitable?",
      ["AWS SDK in Java", "AWS Management Console", "AWS CloudFormation template", "AWS CLI script with loops"], 1,
      "For one-off tasks the point-and-click console needs no setup. Scripts and templates pay off for repeated work. (Adapted from CertSafari.)"),
    Q("Who is responsible for configuring an Amazon S3 bucket so that it is not publicly readable?",
      ["AWS", "The customer", "Amazon CloudFront", "AWS Support"], 1,
      "Access control (bucket policies, Block Public Access) is security IN the cloud – the customer's responsibility."),
  ]
});

/* ---------------- MODULE 3 ---------------- */
MODULES.push({
  id: 3,
  title: "Cloud Delivery Model, Deployment Model & AWS CAF",
  short: "Cloud / hybrid / on-prem, CAF six perspectives",
  theory: `
<h3>Cloud deployment models (AWS view)</h3>
<table>
<tr><th>Model</th><th>Description</th></tr>
<tr><td><b>Cloud (cloud-native / all-in)</b></td><td>All parts of the application run in the cloud – either built there or migrated.</td></tr>
<tr><td><b>Hybrid</b></td><td>Connects cloud resources with existing on-premises infrastructure (e.g. legacy app on-prem + analytics in AWS, linked by VPN/Direct Connect).</td></tr>
<tr><td><b>On-premises (private cloud)</b></td><td>Resources deployed in your own data center using virtualization & resource-management tools.</td></tr>
</table>
<p>NIST also lists: <b>Public</b> (open use by the general public), <b>Private</b> (single organisation), <b>Community</b> (shared by organisations with common concerns), <b>Hybrid</b> (two or more combined).</p>

<h3>Cloud delivery (service) models</h3>
<p>IaaS, PaaS and SaaS – covered in detail in Module 4.</p>

<h3>AWS Cloud Adoption Framework (AWS CAF)</h3>
<p>Uses AWS experience and best practices to help organisations <b>digitally transform and accelerate business outcomes</b> through innovative use of AWS. It groups capabilities into <b>six perspectives</b>:</p>
<table>
<tr><th>Perspective</th><th>Focus</th><th>Typical stakeholders</th></tr>
<tr><td colspan="3" class="sub">Business capabilities</td></tr>
<tr><td><b>Business</b></td><td>Cloud investments accelerate digital transformation & business outcomes (strategy, product, data monetisation)</td><td>CEO, CFO, COO, CIO, CTO</td></tr>
<tr><td><b>People</b></td><td>Bridge between technology and business – culture, org design, leadership, workforce transformation, change acceleration</td><td>CHRO, HR, people managers</td></tr>
<tr><td><b>Governance</b></td><td>Orchestrate cloud initiatives, maximise benefits, minimise risk – program/portfolio mgmt, benefits mgmt, risk, <b>cloud financial management</b></td><td>CFO, CDO, CRO, portfolio managers</td></tr>
<tr><td colspan="3" class="sub">Technical capabilities</td></tr>
<tr><td><b>Platform</b></td><td>Build an enterprise-grade, scalable, hybrid cloud platform; modernise workloads; platform & data architecture; CI/CD</td><td>CTO, architects, engineers</td></tr>
<tr><td><b>Security</b></td><td>Confidentiality, integrity & availability of data and workloads – IAM, threat detection, infrastructure protection, incident response</td><td>CISO, CCO, security engineers</td></tr>
<tr><td><b>Operations</b></td><td>Cloud services delivered at the level agreed with the business – observability, event/incident/problem mgmt, change & release, performance & capacity</td><td>IT ops, site reliability engineers</td></tr>
</table>
<p class="tip">Trick: business side = <b>B-P-G</b> ("Big People Govern"); technical side = <b>P-S-O</b> ("Platform, Security, Operations").</p>
<ul>
<li><b>Transformation domains</b>: Technology → Process → Organization → Product.</li>
<li><b>Transformation journey phases</b>: <b>Envision → Align → Launch → Scale</b>.</li>
</ul>`,
  qs: [
    Q("A company builds a new application where every component runs in AWS. Which deployment model is this?",
      ["Hybrid", "On-premises", "Cloud (cloud-native)", "Community"], 2,
      "A cloud (all-in) deployment runs all parts of the application in the cloud."),
    Q("A bank keeps its core database in its own data center but runs analytics in AWS, connected over a VPN. Which deployment model is this?",
      ["Cloud", "Hybrid", "On-premises", "Public"], 1,
      "Hybrid connects cloud-based resources with existing on-premises infrastructure."),
    Q("Deploying resources in your own data center using virtualization and resource-management tools is called:",
      ["Public cloud", "Hybrid cloud", "On-premises / private cloud", "SaaS"], 2,
      "On-premises deployment (often called private cloud) uses virtualization in your own data center."),
    Q("Which NIST deployment model is shared by several organisations that have common concerns (e.g. compliance)?",
      ["Community cloud", "Public cloud", "Private cloud", "Hybrid cloud"], 0,
      "A community cloud is provisioned for exclusive use by a community of organisations with shared concerns."),
    Q("What is the purpose of the AWS Cloud Adoption Framework (AWS CAF)?",
      ["To calculate monthly AWS bills", "To provide guidance and best practices that help organisations plan and accelerate cloud adoption and digital transformation", "To list all AWS Regions", "To replace the Shared Responsibility Model"], 1,
      "AWS CAF leverages AWS experience to help you digitally transform and accelerate business outcomes through the cloud."),
    Q("How many perspectives does the AWS CAF have?",
      ["Four", "Five", "Six", "Seven"], 2,
      "Six: Business, People, Governance, Platform, Security, Operations."),
    Q("Which THREE AWS CAF perspectives focus on business capabilities?",
      ["Business, People, Governance", "Platform, Security, Operations", "Business, Platform, Security", "People, Operations, Governance"], 0,
      "Business, People and Governance are business-focused; Platform, Security and Operations are technical."),
    Q("Which CAF perspective ensures that cloud investments accelerate digital transformation ambitions and business outcomes?",
      ["People", "Business", "Platform", "Operations"], 1,
      "The Business perspective (CEO, CFO, CIO, CTO) ties cloud investments to business outcomes."),
    Q("Which CAF perspective deals with culture, organisational structure, leadership and workforce skills?",
      ["Governance", "People", "Operations", "Security"], 1,
      "The People perspective is the bridge between technology and business, focusing on culture and workforce transformation."),
    Q("Cloud financial management, risk management and program/portfolio management belong to which CAF perspective?",
      ["Business", "Governance", "Platform", "Operations"], 1,
      "Governance orchestrates cloud initiatives while maximising organisational benefits and minimising transformation-related risks."),
    Q("Which CAF perspective helps build an enterprise-grade, scalable hybrid cloud platform and modernise workloads (including CI/CD)?",
      ["Platform", "Operations", "Security", "People"], 0,
      "The Platform perspective covers platform architecture, data architecture, modern application development and CI/CD."),
    Q("Identity and access management, threat detection and incident response are capabilities of which CAF perspective?",
      ["Operations", "Governance", "Security", "Platform"], 2,
      "The Security perspective protects the confidentiality, integrity and availability of data and cloud workloads."),
    Q("Which CAF perspective ensures cloud services are delivered at a level agreed with the business (monitoring, incident and problem management)?",
      ["Platform", "Operations", "Business", "People"], 1,
      "The Operations perspective covers observability, event management, incident & problem management, change & release management."),
    Q("What is the correct order of the AWS CAF cloud transformation journey phases?",
      ["Align → Envision → Scale → Launch", "Envision → Align → Launch → Scale", "Launch → Envision → Align → Scale", "Plan → Build → Run → Optimise"], 1,
      "Envision (identify opportunities) → Align (gaps & dependencies) → Launch (pilots in production) → Scale (expand pilots)."),
    Q("Which stakeholder would MOST likely be involved in the People perspective?",
      ["Chief Information Security Officer", "Chief Human Resources Officer", "Site reliability engineer", "Cloud architect"], 1,
      "People perspective stakeholders include CHRO, HR leaders and people managers."),
  ]
});

/* ---------------- MODULE 4 ---------------- */
MODULES.push({
  id: 4,
  title: "Cloud Service Models – IaaS, PaaS, SaaS",
  short: "Service models, who manages what, AWS examples",
  theory: `
<h3>The three service (delivery) models</h3>
<table>
<tr><th>Model</th><th>You get</th><th>You manage</th><th>AWS examples</th></tr>
<tr><td><b>IaaS</b><br>Infrastructure as a Service</td><td>Basic building blocks – virtual servers, networking, storage</td><td>OS, runtime, middleware, apps, data</td><td>Amazon EC2, Amazon VPC, Amazon EBS</td></tr>
<tr><td><b>PaaS</b><br>Platform as a Service</td><td>Platform to deploy code; provider manages infrastructure & OS</td><td>Applications & data</td><td>AWS Elastic Beanstalk, (Amazon RDS – managed DB)</td></tr>
<tr><td><b>SaaS</b><br>Software as a Service</td><td>Complete product run & managed by provider</td><td>Only your data / users / settings</td><td>Amazon WorkMail, Amazon Chime, Amazon WorkDocs; Gmail, Salesforce, Office 365</td></tr>
</table>

<h3>Who manages each layer?</h3>
<table class="stack">
<tr><th>Layer</th><th>On-prem</th><th>IaaS</th><th>PaaS</th><th>SaaS</th></tr>
<tr><td>Applications</td><td class="you">You</td><td class="you">You</td><td class="you">You</td><td class="aws">Provider</td></tr>
<tr><td>Data</td><td class="you">You</td><td class="you">You</td><td class="you">You</td><td class="you">You*</td></tr>
<tr><td>Runtime / middleware</td><td class="you">You</td><td class="you">You</td><td class="aws">Provider</td><td class="aws">Provider</td></tr>
<tr><td>Operating system</td><td class="you">You</td><td class="you">You</td><td class="aws">Provider</td><td class="aws">Provider</td></tr>
<tr><td>Virtualization</td><td class="you">You</td><td class="aws">Provider</td><td class="aws">Provider</td><td class="aws">Provider</td></tr>
<tr><td>Servers, storage, networking</td><td class="you">You</td><td class="aws">Provider</td><td class="aws">Provider</td><td class="aws">Provider</td></tr>
</table>
<p class="tip">IaaS = <b>most control</b>, most work. SaaS = <b>least management</b>, least control. *In SaaS you still own your data and user access.</p>

<h3>Serverless / FaaS</h3>
<p><b>AWS Lambda</b> is Function-as-a-Service (serverless): you upload functions, AWS runs them on events and bills per request/duration. Often grouped with PaaS.</p>

<h3>Key cloud concepts</h3>
<ul>
<li><b>Scalability</b> – ability to handle growth by adding resources (scale up = bigger server, scale out = more servers).</li>
<li><b>Elasticity</b> – automatically scale out <i>and in</i> to match demand.</li>
<li><b>High availability</b> – system stays operational with minimal downtime (e.g. multi-AZ).</li>
<li><b>Fault tolerance</b> – keeps working even if components fail (no interruption).</li>
<li><b>Decoupling</b> – reduce inter-dependencies so a failure/change in one part does not cascade (e.g. SQS queues).</li>
<li><b>Agility</b> – speed of getting resources and experimenting.</li>
</ul>`,
  qs: [
    Q("Which cloud service model gives the customer the MOST control over networking, storage and the operating system?",
      ["SaaS", "PaaS", "IaaS", "FaaS"], 2,
      "IaaS provides the basic building blocks and the highest level of flexibility and management control."),
    Q("A team uploads application code and the provider handles OS patching, capacity provisioning and load balancing. Which model is this?",
      ["IaaS", "PaaS", "SaaS", "On-premises"], 1,
      "PaaS removes the need to manage underlying infrastructure so you can focus on deploying and managing applications."),
    Q("A completed product that is run and managed by the provider, which end users simply use, is:",
      ["IaaS", "PaaS", "SaaS", "Hybrid cloud"], 2,
      "SaaS – you don't think about how the service is maintained or the infrastructure; you only think about how you'll use it."),
    Q("Amazon EC2 is an example of which service model?",
      ["SaaS", "PaaS", "IaaS", "FaaS"], 2,
      "EC2 provides virtual servers – infrastructure you control from the OS up."),
    Q("AWS Elastic Beanstalk is BEST described as:",
      ["IaaS", "PaaS", "SaaS", "A database service"], 1,
      "Elastic Beanstalk is a PaaS: upload code and it handles deployment, capacity, load balancing, scaling and health monitoring."),
    Q("Which of the following is a SaaS offering?",
      ["Amazon EC2", "Amazon VPC", "AWS Elastic Beanstalk", "Amazon WorkMail"], 3,
      "Amazon WorkMail is a managed business email service – a finished application for end users."),
    Q("In the IaaS model, which layers does the customer manage?",
      ["Only the data", "Operating system, runtime, applications and data", "Physical servers and networking", "Nothing – the provider manages all"], 1,
      "In IaaS the provider manages virtualization, servers, storage and networking; you manage OS and everything above."),
    Q("Which service model requires the LEAST management effort from the customer?",
      ["IaaS", "PaaS", "SaaS", "On-premises"], 2,
      "SaaS – the provider runs everything; you just use the software and manage your own data/users."),
    Q("AWS Lambda is MOST accurately categorised as:",
      ["IaaS", "Function as a Service (serverless compute)", "SaaS", "Bare-metal hosting"], 1,
      "Lambda runs code in response to events without provisioning or managing servers – serverless / FaaS."),
    Q("A company migrating a legacy application needs custom kernel modules and full control of the OS. Which model should it choose?",
      ["SaaS", "PaaS", "IaaS (e.g. Amazon EC2)", "FaaS"], 2,
      "Only IaaS gives full OS-level control needed for custom kernel configuration."),
    Q("A startup's developers want to focus only on writing a web app, not on managing servers or OS patches. Which AWS service fits BEST?",
      ["Amazon EC2", "AWS Elastic Beanstalk", "Amazon VPC", "Amazon EBS"], 1,
      "Elastic Beanstalk (PaaS) manages the platform so developers just deploy code."),
    Q("Even in a SaaS model, what remains the customer's responsibility?",
      ["Patching servers", "Managing the hypervisor", "Their own data and user access settings", "Physical security"], 2,
      "You always own your data and who can access it, regardless of service model."),
    Q("Reducing inter-dependencies between components so a failure in one does not cascade to others is called:",
      ["Integration", "Decoupling", "Aggregation", "Segregation"], 1,
      "Decoupling (e.g. using queues) makes architectures more resilient. (Adapted from Whizlabs.)"),
    Q("What is the difference between scalability and elasticity?",
      ["They are identical", "Scalability is the ability to grow by adding resources; elasticity is automatically scaling out AND in to match demand", "Elasticity only applies to storage", "Scalability means reducing cost"], 1,
      "Elasticity adds automatic, bidirectional matching of capacity to demand."),
    Q("A system that continues operating without interruption even when a component fails is said to be:",
      ["Elastic", "Fault tolerant", "Agile", "Serverless"], 1,
      "Fault tolerance = no interruption on failure. High availability = minimal downtime."),
  ]
});

/* ---------------- MODULE 5 ---------------- */
MODULES.push({
  id: 5,
  title: "AWS Global Infrastructure",
  short: "Regions, AZs, edge locations, Local Zones, Region choice",
  theory: `
<h3>Building blocks</h3>
<table>
<tr><th>Component</th><th>Key facts</th></tr>
<tr><td><b>Region</b></td><td>Physical geographic area (e.g. <code>ap-south-1</code> Mumbai) containing <b>multiple, isolated Availability Zones</b> – new Regions have <b>at least 3 AZs</b>. Regions are isolated from each other; data stays in a Region unless you move it.</td></tr>
<tr><td><b>Availability Zone (AZ)</b></td><td><b>One or more discrete data centers</b> with redundant power, networking and connectivity. AZs are physically separated (meaningful distance, typically within ~100 km) and linked by high-bandwidth, low-latency fiber. Named like <code>ap-south-1a</code>.</td></tr>
<tr><td><b>Data centers</b></td><td>Where the servers live; locations not disclosed; designed for security and redundancy.</td></tr>
<tr><td><b>Edge locations / Points of Presence</b></td><td>600+ PoPs used by <b>Amazon CloudFront</b> (CDN caching) and <b>Route 53</b> (DNS). <b>Regional edge caches</b> sit between origin and edge locations with a larger cache for less popular content.</td></tr>
<tr><td><b>Local Zones</b></td><td>Extension of a Region placing compute, storage & database closer to large population/industry centers → <b>single-digit millisecond latency</b> (media rendering, real-time gaming).</td></tr>
<tr><td><b>Wavelength Zones</b></td><td>AWS infrastructure embedded in telecom 5G networks for ultra-low latency mobile apps.</td></tr>
<tr><td><b>AWS Outposts</b></td><td>AWS-managed racks running AWS services in <b>your own data center</b>.</td></tr>
</table>
<div class="callout"><b>High availability:</b> deploy across <b>multiple AZs</b>. <b>Disaster recovery from a Region-wide failure:</b> use <b>multiple Regions</b>.</div>

<h3>Choosing a Region – 4 factors</h3>
<ol>
<li><b>Compliance / data governance & legal requirements</b> – e.g. data must stay in India.</li>
<li><b>Proximity to customers (latency)</b> – closer = faster.</li>
<li><b>Service availability</b> – not every service/feature is in every Region.</li>
<li><b>Pricing</b> – the same service can cost different amounts in different Regions.</li>
</ol>

<h3>Global vs Regional services</h3>
<p><b>Global:</b> IAM, Route 53, CloudFront, AWS Organizations. <b>Regional:</b> EC2 (AZ-level instances), S3 buckets, EFS, RDS, Lambda… <b>AZ-scoped:</b> EC2 instances, EBS volumes, subnets.</p>

<h3>AWS service categories</h3>
<p>Compute (EC2, Lambda, Elastic Beanstalk) · Storage (S3, EBS, EFS, Glacier) · Database (RDS, DynamoDB, Aurora) · Networking & Content Delivery (VPC, CloudFront, Route 53) · Security, Identity & Compliance (IAM, KMS, Shield) · Management & Governance (CloudWatch, CloudTrail, Config) · Analytics · Machine Learning · Containers · Cost Management (Cost Explorer, Budgets).</p>`,
  qs: [
    Q("What is an AWS Region?",
      ["A single data center", "A physical geographic location containing multiple isolated Availability Zones", "A CloudFront cache location", "A group of AWS accounts"], 1,
      "Each Region is a separate geographic area with multiple, isolated and physically separate AZs."),
    Q("An Availability Zone consists of:",
      ["Exactly one server rack", "One or more discrete data centers with redundant power, networking and connectivity", "All data centers in a country", "Edge locations in a city"], 1,
      "An AZ is one or more data centers with redundant power, networking and connectivity within a Region."),
    Q("What is the minimum number of Availability Zones in a newly launched AWS Region?",
      ["One", "Two", "Three", "Six"], 2,
      "AWS designs new Regions with at least three physically separate AZs. (CertSafari practice question.)"),
    Q("How should you architect an application to remain available if one data center fails?",
      ["Use a bigger instance type", "Deploy across multiple Availability Zones", "Use multiple edge locations", "Store data on instance store"], 1,
      "Multi-AZ deployment is the standard way to achieve high availability within a Region."),
    Q("A company needs its application to survive the failure of an ENTIRE Region. What should it do?",
      ["Add more AZs in the same Region", "Deploy in two or more separate AWS Regions", "Use larger EC2 instances", "Enable S3 versioning"], 1,
      "Regions are isolated from each other, so multi-Region deployment protects against a Region-wide event."),
    Q("Edge locations are primarily used by which services?",
      ["Amazon EC2 and Amazon EBS", "Amazon CloudFront and Amazon Route 53", "Amazon RDS and DynamoDB", "AWS Lambda and Elastic Beanstalk"], 1,
      "Edge locations cache content (CloudFront) and answer DNS queries (Route 53) close to users."),
    Q("A law requires that customer data never leaves India. What should the company do?",
      ["Use an edge location in India", "Store and process the data in an AWS Region located in India", "Use AWS global services only", "Enable CloudFront geo-restriction"], 1,
      "Data residency/compliance is a key Region selection factor; data stays in the Region you choose unless you move it."),
    Q("Which of the following is NOT one of the main factors for selecting an AWS Region?",
      ["Compliance with data governance and legal requirements", "Proximity to customers (latency)", "Available services and features", "The time zone of the AWS account owner's office"], 3,
      "The four factors are compliance, latency/proximity, service availability and pricing."),
    Q("A game studio needs single-digit millisecond latency for users in a large city far from the nearest Region. Which option fits BEST?",
      ["AWS Local Zones", "An additional Availability Zone", "Amazon S3 Glacier", "AWS Organizations"], 0,
      "Local Zones place compute, storage and database services closer to large population centers for single-digit ms latency."),
    Q("What is a CloudFront regional edge cache?",
      ["A backup Region", "A caching layer between origin servers and edge locations with a larger cache for less popular content", "A type of EBS volume", "An Availability Zone used only for databases"], 1,
      "Regional edge caches hold content that isn't popular enough to stay at every edge location, reducing trips to the origin."),
    Q("Which service is Regional (not global)?",
      ["AWS IAM", "Amazon Route 53", "Amazon CloudFront", "Amazon EFS"], 3,
      "EFS file systems live in a Region; IAM, Route 53 and CloudFront are global services. (Adapted from Whizlabs.)"),
    Q("How are Availability Zones within a Region connected?",
      ["Over the public internet", "Through high-bandwidth, low-latency, redundant private fiber networking", "By satellite links", "They are not connected"], 1,
      "AZs are interconnected with fully redundant, dedicated metro fiber for low-latency replication."),
    Q("The same EC2 instance type costs more in one Region than another. Which Region selection factor does this relate to?",
      ["Compliance", "Pricing", "Latency", "Service availability"], 1,
      "Prices vary by Region due to local costs such as power, land and taxes."),
    Q("Which option runs AWS infrastructure and services inside a customer's own data center?",
      ["AWS Local Zones", "AWS Wavelength", "AWS Outposts", "Edge locations"], 2,
      "AWS Outposts are AWS-managed racks installed on-premises for a consistent hybrid experience."),
    Q("Amazon CloudFront belongs to which AWS service category?",
      ["Compute", "Storage", "Networking & Content Delivery", "Database"], 2,
      "CloudFront is a content delivery network (CDN) in the Networking & Content Delivery category."),
    Q("In the AZ name 'ap-south-1a', what does 'ap-south-1' represent?",
      ["The edge location", "The Region code", "The data center ID", "The account ID"], 1,
      "The Region code (ap-south-1 = Mumbai) is followed by a letter identifying the AZ."),
  ]
});

/* ---------------- MODULE 6 ---------------- */
MODULES.push({
  id: 6,
  title: "Amazon EC2 & Launching EC2 Instances",
  short: "AMIs, key pairs, user data, security groups, lifecycle",
  theory: `
<h3>Compute overview</h3>
<p><b>Amazon EC2 (Elastic Compute Cloud)</b> provides resizable virtual servers (<b>instances</b>) in the cloud – IaaS. You choose OS, CPU, memory, storage and networking, and pay only for what you use.</p>

<h3>Launch-instance steps (lab)</h3>
<ol>
<li><b>Name & tags</b> (e.g. Name = WebServer).</li>
<li><b>AMI</b> – Amazon Machine Image: template with OS + software (Amazon Linux, Ubuntu, Windows…). Contains a root-volume template, launch permissions and block-device mapping. Sources: Quick Start, My AMIs, AWS Marketplace, Community.</li>
<li><b>Instance type</b> – hardware (vCPU, RAM, network). Name <code>t3.micro</code> → <b>t</b> = family, <b>3</b> = generation, <b>micro</b> = size. Extra letters: <code>m5d</code> (d = local NVMe), <code>c7g</code> (g = Graviton).</li>
<li><b>Key pair</b> – AWS keeps the <b>public key</b>, you download the <b>private key</b> (<code>.pem</code> for OpenSSH, <code>.ppk</code> for PuTTY). Lose it = cannot recover it from AWS.</li>
<li><b>Network settings</b> – VPC, subnet, auto-assign public IP, <b>security group</b>.</li>
<li><b>Storage</b> – root EBS volume size/type, extra volumes.</li>
<li><b>Advanced details</b> – IAM role (instance profile), termination protection, <b>user data</b>.</li>
</ol>

<h3>User data</h3>
<p>Script passed at launch that runs <b>as root on the first boot</b> – used to install/configure software (bootstrap):</p>
<pre>#!/bin/bash
yum update -y
yum install -y httpd
systemctl start httpd
echo "Hello from EC2" > /var/www/html/index.html</pre>
<p>Instance metadata (IPs, instance ID…) is available at <code>http://169.254.169.254/latest/meta-data/</code>.</p>

<h3>Security groups</h3>
<ul>
<li>Virtual firewall at the <b>instance (ENI) level</b>.</li>
<li><b>Stateful</b> – return traffic is automatically allowed.</li>
<li><b>Allow rules only</b> (no deny rules). New SG: all inbound denied, all outbound allowed.</li>
<li>Common ports: SSH 22, RDP 3389, HTTP 80, HTTPS 443. Changes apply immediately, even to running instances.</li>
</ul>

<h3>Instance lifecycle</h3>
<p><code>pending → running ⇄ stopping → stopped</code>; <code>running → rebooting → running</code>; <code>shutting-down → terminated</code>.</p>
<table>
<tr><th>Action</th><th>Effect</th></tr>
<tr><td>Reboot</td><td>Same host, keeps IPs & instance-store data.</td></tr>
<tr><td>Stop / start</td><td>No compute charge while stopped (EBS still billed). May move host; <b>public IPv4 changes</b> (use Elastic IP for static); instance-store data lost.</td></tr>
<tr><td>Hibernate</td><td>RAM contents saved to the encrypted EBS root volume; fast resume.</td></tr>
<tr><td>Terminate</td><td>Instance gone permanently; root EBS deleted by default (<i>DeleteOnTermination</i>). Prevent with <b>termination protection</b>.</td></tr>
</table>

<h3>Connecting</h3>
<ul>
<li><b>EC2 Instance Connect</b> – browser-based SSH from the console; pushes a one-time SSH public key (valid 60 s); access controlled by IAM. Works with Amazon Linux/Ubuntu; SG must allow port 22.</li>
<li><b>SSH client</b>: <code>ssh -i key.pem ec2-user@&lt;public-ip&gt;</code> (chmod 400 key.pem).</li>
<li><b>PuTTY (optional, Windows)</b>: convert .pem → .ppk with <b>PuTTYgen</b>.</li>
<li>Windows instances: RDP (3389) – decrypt the Administrator password with your key pair.</li>
<li>Also: Session Manager (no open ports needed).</li>
</ul>`,
  qs: [
    Q("What does an Amazon Machine Image (AMI) provide?",
      ["The hardware configuration of an instance", "A template containing the OS and software needed to launch an instance", "A firewall for the instance", "A backup of the instance's RAM"], 1,
      "An AMI includes a root volume template (OS, app server, apps), launch permissions and block device mapping."),
    Q("In the instance type 't3.micro', what does '3' represent?",
      ["Number of vCPUs", "Instance generation", "Size", "Availability Zone"], 1,
      "t = instance family, 3 = generation, micro = size within the family."),
    Q("Which statement about EC2 key pairs is TRUE?",
      ["AWS stores the private key so you can download it again later", "AWS stores the public key; you are responsible for keeping the private key", "Key pairs are used to sign in to the AWS console", "Key pairs replace security groups"], 1,
      "AWS keeps the public key on the instance; you download the private key once. If you lose it, AWS cannot recover it."),
    Q("What is EC2 user data typically used for?",
      ["Storing database records", "Running a bootstrap script at first launch, e.g. installing a web server", "Defining IAM policies", "Encrypting EBS volumes"], 1,
      "User data scripts run as root when the instance first boots, automating configuration tasks."),
    Q("Which statement about security groups is CORRECT?",
      ["They are stateless and need explicit return rules", "They are stateful and support allow rules only", "They support both allow and deny rules", "They apply to the whole Region"], 1,
      "Security groups are stateful (return traffic automatically allowed) and you can only specify allow rules."),
    Q("By default, a newly created custom security group:",
      ["Allows all inbound and all outbound traffic", "Denies all inbound traffic and allows all outbound traffic", "Denies all traffic in both directions", "Allows only SSH inbound"], 1,
      "New security groups have no inbound rules (all inbound denied) and an outbound rule allowing all traffic."),
    Q("You must allow SSH access to a Linux instance only from your office IP. Which inbound rule is correct?",
      ["TCP 3389 from 0.0.0.0/0", "TCP 22 from your office IP /32", "TCP 80 from your office IP /32", "All traffic from 0.0.0.0/0"], 1,
      "SSH uses TCP port 22; restricting the source to a single /32 IP follows least privilege. 3389 is RDP."),
    Q("A stopped EC2 instance with an attached EBS root volume incurs charges for:",
      ["Compute (instance hours) only", "EBS storage only", "Both compute and storage", "Nothing"], 1,
      "You are not billed for instance usage while stopped, but EBS volumes continue to be charged."),
    Q("What happens to the root EBS volume when you terminate an instance with default settings?",
      ["It is kept and detached", "It is deleted (DeleteOnTermination = true)", "It is converted to a snapshot automatically", "It moves to S3 Glacier"], 1,
      "By default the root volume's DeleteOnTermination flag is true, so it is deleted when the instance terminates."),
    Q("After you stop and start an instance (without an Elastic IP), what changes?",
      ["Its instance ID", "Its public IPv4 address", "Its AMI", "Its key pair"], 1,
      "The public IPv4 address is released on stop and a new one is assigned on start. Use an Elastic IP for a static public address."),
    Q("How does EC2 Instance Connect provide SSH access?",
      ["It permanently copies your .pem file to the instance", "It pushes a one-time SSH public key to the instance metadata, valid for 60 seconds, with access controlled by IAM", "It opens RDP on port 3389", "It requires PuTTY"], 1,
      "Instance Connect uses short-lived keys and IAM policies; the SG must still allow inbound port 22."),
    Q("To connect to a Linux instance using PuTTY on Windows, you must first:",
      ["Convert the .pem private key to .ppk using PuTTYgen", "Open port 3389", "Install the AWS CLI", "Attach an Elastic IP"], 0,
      "PuTTY does not natively support .pem; PuTTYgen converts it to .ppk format."),
    Q("Which setting prevents an instance from being accidentally terminated from the console, CLI or API?",
      ["Hibernation", "Termination protection", "Detailed monitoring", "Placement groups"], 1,
      "Enable termination protection (DisableApiTermination) to block accidental terminations."),
    Q("From inside an instance, which address returns instance metadata such as the instance ID?",
      ["10.0.0.1", "127.0.0.1", "169.254.169.254", "192.168.1.1"], 2,
      "Instance Metadata Service is reachable at the link-local address 169.254.169.254."),
    Q("What does hibernating an EC2 instance do?",
      ["Deletes the instance", "Saves in-memory (RAM) contents to the EBS root volume so it resumes quickly", "Moves the instance to another Region", "Converts it to a Spot instance"], 1,
      "Hibernation writes RAM to the encrypted EBS root volume; on start, RAM is restored and processes resume."),
    Q("Can you change the security group rules of a running instance?",
      ["No, you must stop the instance first", "Yes, changes take effect immediately", "Only after a reboot", "Only via AWS Support"], 1,
      "Security group rule changes apply immediately to all associated instances, running or stopped."),
  ]
});
