/* Modules 1–3.  Each module: topics = [key, name, theoryHTML];  qs = [topicKey, question, options, answer(index | [indexes]), explanation] */
window.MODULES = [];
window.M = m => MODULES.push(m);

M({
  id: 1, title: "Cloud Computing Foundation & Essential Characteristics", short: "What cloud is, NIST's 5 characteristics, 6 advantages",
  topics: [
    ["def", "Introduction to cloud computing", `
<p><b>Cloud computing</b> = the <b>on-demand delivery</b> of compute power, databases, storage, applications and other IT resources <b>through the internet</b> with <b>pay-as-you-go pricing</b>.</p>
<ul>
<li>Infrastructure is treated as <b>software (code)</b> rather than hardware: you provision it in minutes, change it, and release it when you no longer need it.</li>
<li>No long-term contracts and no up-front hardware purchase. You pay only for what you consume.</li>
</ul>
<table>
<tr><th></th><th>Traditional (on-premises)</th><th>Cloud</th></tr>
<tr><td>Cost model</td><td>Large up-front <b>capital expense (CapEx)</b></td><td>Variable <b>operational expense (OpEx)</b>, pay-as-you-go</td></tr>
<tr><td>Capacity</td><td>Guess and buy for <b>peak</b>: idle most of the time, or outages if you guess too low</td><td>Scale up and down with demand</td></tr>
<tr><td>Speed</td><td>Weeks or months to buy, ship and rack servers</td><td>Minutes</td></tr>
<tr><td>Maintenance</td><td>You run the data center (power, cooling, security, hardware)</td><td>Provider does the undifferentiated heavy lifting</td></tr>
<tr><td>Reach</td><td>Limited to your own locations</td><td>Global, in many Regions</td></tr>
</table>`],
    ["nist", "Five essential characteristics (NIST)", `
<p>NIST SP 800-145 defines the <b>five essential characteristics</b> a service must have to count as cloud:</p>
<table>
<tr><th>Characteristic</th><th>Meaning</th><th>Recognise it in a question</th></tr>
<tr><td><b>On-demand self-service</b></td><td>You provision resources yourself, automatically, with no human interaction with the provider</td><td>"launched servers from a portal at 2 AM without contacting anyone"</td></tr>
<tr><td><b>Broad network access</b></td><td>Available over the network through standard devices (phones, tablets, laptops, workstations)</td><td>"access from any device over the internet"</td></tr>
<tr><td><b>Resource pooling</b></td><td>The provider pools resources to serve many customers (<b>multi-tenant</b>), assigning them dynamically. You don't know or control the exact physical location.</td><td>"shared hardware", "multi-tenant", "location independence"</td></tr>
<tr><td><b>Rapid elasticity</b></td><td>Capacity scales out and in quickly, often automatically, and appears unlimited</td><td>"adds servers during a traffic spike and removes them after"</td></tr>
<tr><td><b>Measured service</b></td><td>Usage is metered, monitored and reported, and you are billed for what you use (like electricity)</td><td>"metered", "billed for exactly what was used"</td></tr>
</table>
<p class="tip">Memory trick, <b>O-B-R-R-M</b>: "<b>O</b>nly <b>B</b>ig <b>R</b>esources <b>R</b>eally <b>M</b>atter". Long-term contracts, fixed capacity and up-front purchases are <b>never</b> cloud characteristics.</p>`],
    ["adv", "Six advantages of cloud computing", `
<ol>
<li><b>Trade fixed (capital) expense for variable expense.</b> Instead of investing in data centers and servers up front, you pay only when you consume resources, and only for how much you consume.</li>
<li><b>Benefit from massive economies of scale.</b> AWS aggregates usage from hundreds of thousands of customers, which gives it a lower variable cost. It passes this on as lower pay-as-you-go prices.</li>
<li><b>Stop guessing capacity.</b> No more over-provisioning (expensive idle servers) or under-provisioning (outages). Scale up or down within minutes.</li>
<li><b>Increase speed and agility.</b> New resources are a click away, so the cost and time to experiment and innovate drop sharply.</li>
<li><b>Stop spending money running and maintaining data centers.</b> Spend on your customers instead of racking, stacking and powering servers.</li>
<li><b>Go global in minutes.</b> Deploy in multiple Regions around the world for lower latency, at minimal cost.</li>
</ol>
<table>
<tr><th>Scenario keyword</th><th>Advantage</th></tr>
<tr><td>CapEx → OpEx, no up-front purchase, pay when used</td><td>Fixed → variable expense</td></tr>
<tr><td>Lower prices because of AWS's size</td><td>Economies of scale</td></tr>
<tr><td>Idle servers, sized for peak, outages from too little capacity</td><td>Stop guessing capacity</td></tr>
<tr><td>Experiment fast, resources in minutes</td><td>Speed and agility</td></tr>
<tr><td>Focus on customers, not racking and powering servers</td><td>Stop running data centers</td></tr>
<tr><td>Users in many countries, low latency worldwide</td><td>Go global in minutes</td></tr>
</table>`],
    ["obj", "Course objectives & certification path", `
<p>The course (AWS Academy Cloud Foundations) teaches you to:</p>
<ul><li>Define the AWS Cloud and explain its value proposition and pricing philosophy.</li>
<li>Explain the AWS global infrastructure and the Shared Responsibility Model.</li>
<li>Identify and use the core compute, storage, networking and database services.</li>
<li>Recognise basic architecture, security and cost-optimisation principles.</li></ul>
<p>It maps to the <b>AWS Certified Cloud Practitioner (CLF-C02)</b>, a foundational certification. Its four content areas are Cloud Concepts, Security & Compliance, Cloud Technology & Services, and Billing, Pricing & Support. Every module here feeds one of those areas.</p>`]
  ],
  qs: [
    ["def", "Which statement BEST defines cloud computing?", ["Renting a fixed rack in a colocation facility on a 3-year contract", "On-demand delivery of IT resources over the internet with pay-as-you-go pricing", "Buying servers and installing virtualization software in your own data center", "Outsourcing all IT staff to a managed service provider"], 1, "AWS defines cloud computing as the on-demand delivery of compute, storage, databases, applications and other IT resources through the internet with pay-as-you-go pricing."],
    ["def", "In cloud computing, how is infrastructure treated?", ["As fixed hardware bought for the long term", "As software that you can provision, change and release on demand", "As a one-time capital purchase", "As something only the provider can change"], 1, "In the cloud, infrastructure is treated like software. You create it in minutes, modify it, and throw it away when you no longer need it."],
    ["def", "Which is a typical PROBLEM with traditional on-premises infrastructure that cloud computing solves?", ["Data can never be encrypted", "Servers must be bought up front and sized for peak demand, so they sit idle much of the time", "Applications cannot run on Linux", "You cannot use virtualization"], 1, "On-premises infrastructure needs a large up-front purchase and guesswork about capacity. The cloud replaces that with pay-as-you-go and elastic capacity."],
    ["def", "What does pay-as-you-go pricing mean?", ["You pay a fixed annual fee whether or not you use resources", "You pay only for the resources you actually consume, with no long-term contract required", "You pay for the peak capacity you might need", "Resources are free until you exceed a quota"], 1, "Pay-as-you-go means paying only for what you use, for as long as you use it."],
    ["nist", "Which of the following is NOT one of NIST's five essential characteristics of cloud computing?", ["On-demand self-service", "Resource pooling", "Measured service", "Long-term fixed-capacity contracts"], 3, "The five characteristics are on-demand self-service, broad network access, resource pooling, rapid elasticity and measured service. Long-term fixed contracts are the opposite of cloud."],
    ["nist", "A developer launches servers from a web portal at 2 AM without contacting anyone at the provider. Which characteristic is this?", ["Broad network access", "On-demand self-service", "Resource pooling", "Measured service"], 1, "On-demand self-service: you provision capabilities automatically, with no human interaction with the provider."],
    ["nist", "The provider serves many customers from the same physical hardware and assigns resources dynamically according to demand. Which characteristic is this?", ["Resource pooling", "Rapid elasticity", "Broad network access", "Measured service"], 0, "Resource pooling is the multi-tenant model. Resources are pooled and dynamically assigned, and you generally can't control their exact location."],
    ["nist", "Cloud usage is metered, and you are billed for exactly what you consumed, like an electricity bill. Which characteristic is this?", ["On-demand self-service", "Resource pooling", "Measured service", "Rapid elasticity"], 2, "Measured service: usage is monitored, controlled and reported, which gives both provider and consumer transparency."],
    ["nist", "A news site automatically adds servers during a viral story and removes them when traffic drops, with no manual action. Which concept is this?", ["Rapid elasticity", "Global reach", "Economies of scale", "Broad network access"], 0, "Rapid elasticity means capacity scales out and in, often automatically, to match demand."],
    ["nist", "Employees use the same cloud application from phones, tablets and laptops over the internet. Which characteristic is this?", ["Resource pooling", "Broad network access", "Measured service", "On-demand self-service"], 1, "Broad network access means capabilities are reachable over the network from many kinds of client devices."],
    ["adv", "A company now pays only when it consumes resources instead of buying servers up front. Which advantage of cloud computing is this?", ["Go global in minutes", "Trade fixed expense for variable expense", "Increase speed and agility", "Stop guessing capacity"], 1, "Trading capital (fixed) expense for variable expense means paying only for what you use, instead of investing heavily in data centers up front."],
    ["adv", "AWS can offer lower pay-as-you-go prices because it combines the usage of hundreds of thousands of customers. Which advantage is this?", ["Benefit from massive economies of scale", "Increase speed and agility", "Go global in minutes", "Trade fixed for variable expense"], 0, "Economies of scale: AWS operates at huge scale, gets lower costs, and passes the savings on as lower prices."],
    ["adv", "A hospital bought servers sized for its flu-season peak, and they sit idle about 80% of the year. Which cloud advantage directly solves this?", ["Go global in minutes", "Benefit from massive economies of scale", "Stop guessing capacity", "Stop spending money on data centers"], 2, "Provisioning for the peak wastes money. With 'stop guessing capacity' you scale up for the peak and back down afterwards."],
    ["adv", "A startup deploys its application in Regions across Asia, Europe and America with a few clicks. Which advantage is this?", ["Increase speed and agility", "Go global in minutes", "Resource pooling", "Measured service"], 1, "Go global in minutes: deploy in several Regions worldwide to give users lower latency at minimal cost."],
    ["adv", "New IT resources arrive in minutes instead of weeks, so experiments cost much less time and money. Which advantage is this?", ["Increase speed and agility", "Stop guessing capacity", "Economies of scale", "Go global in minutes"], 0, "Speed and agility: developers get resources in minutes, which makes fast experimentation and innovation possible."],
    ["adv", "A company wants its engineers to focus on its customers rather than on racking, stacking and powering servers. Which advantage fits?", ["Go global in minutes", "Stop spending money running and maintaining data centers", "Trade fixed expense for variable expense", "Measured service"], 1, "When AWS handles the heavy lifting of running data centers, you can focus on the projects that differentiate your business."],
    ["adv", "A law firm needs large compute power for a few weeks during a big case, then almost none. Which advantage helps MOST?", ["Variable pay-as-you-go expense instead of fixed capacity", "A single large up-front purchase", "Long-term reserved hardware", "Economies of scale only"], 0, "For bursty workloads, a variable expense means you pay only during the busy weeks. This is the 'fixed to variable expense' advantage."],
    ["adv", "Which of the following is NOT one of the six advantages of cloud computing?", ["Stop guessing capacity", "Go global in minutes", "The customer no longer has any security responsibility", "Benefit from massive economies of scale"], 2, "Security is shared under the Shared Responsibility Model. The customer always keeps responsibility for security IN the cloud."],
  ]
});

M({
  id: 2, title: "AWS Architecture Overview & Ways to Access AWS", short: "Console, CLI, SDKs, CloudShell, Region selector, Shared Responsibility",
  topics: [
    ["aws", "Introduction to AWS", `
<p><b>Amazon Web Services (AWS)</b> is a secure cloud platform with <b>200+ fully featured services</b> (compute, storage, databases, networking, analytics, machine learning, security and more) delivered from data centers around the world.</p>
<ul><li>Every interaction with AWS, whether a console click, a CLI command or SDK code, is ultimately an <b>API call over HTTPS</b> that is authenticated and authorised by IAM.</li>
<li>Services are combined like building blocks to build solutions.</li></ul>`],
    ["console", "AWS Management Console & Console Home", `
<ul>
<li><b>AWS Management Console</b>: the web-based <b>graphical</b> interface (point and click). Best for learning, one-off tasks and visual monitoring. Not good for repeatable automation.</li>
<li>You sign in as the root user or an IAM user (password + MFA). It also comes as the <i>AWS Console Mobile App</i>.</li>
<li><b>Console Home</b>: the first page after sign-in. A customisable dashboard of <b>widgets</b> such as <i>Recently visited</i>, <i>AWS Health</i>, <i>Cost and usage</i>, <i>Welcome to AWS</i>, <i>Explore AWS</i> and <i>Applications</i>. It also has a unified search bar and favourites.</li>
</ul>`],
    ["cli", "AWS Command Line Interface (CLI)", `
<ul>
<li>A unified, open-source tool to control many AWS services from a terminal (Windows, macOS, Linux).</li>
<li>Used for <b>scripting and automation</b> of repetitive tasks.</li>
<li>Setup: <code>aws configure</code> asks for the <b>access key ID</b>, <b>secret access key</b>, default Region and output format (json/text/table). These are stored in <code>~/.aws/credentials</code> and <code>~/.aws/config</code>.</li>
<li>Syntax: <code>aws &lt;service&gt; &lt;command&gt; [options]</code>, for example <code>aws s3 ls</code> (list buckets), <code>aws ec2 describe-instances</code>, <code>aws s3 cp file.txt s3://my-bucket/</code>.</li>
</ul>`],
    ["sdk", "AWS Software Development Kits (SDKs)", `
<ul>
<li>Language-specific libraries for calling AWS from <b>inside your application code</b>: Python (<b>Boto3</b>), Java, JavaScript/Node.js, .NET, Go, PHP, Ruby, C++, Rust and more.</li>
<li>They handle request signing (authentication), retries, error handling and data serialisation for you.</li>
<li>Like the CLI, they use programmatic credentials: access keys or, better, temporary credentials from an <b>IAM role</b>.</li>
</ul>`],
    ["region", "Region selector & global services", `
<ul>
<li>The <b>Region selector</b> (top-right of the console) sets which Region you are viewing and creating resources in. Most resources are <b>Regional</b>.</li>
<li>Classic trap: "I launched an instance yesterday but the console shows none". You're looking at a <b>different Region</b>.</li>
<li><b>Global services</b> show "Global" instead of a Region: <b>IAM</b>, Route 53, CloudFront, AWS Organizations.</li>
</ul>`],
    ["shell", "AWS CloudShell", `
<ul>
<li>A <b>browser-based shell</b> launched from the console toolbar. It is <b>pre-authenticated</b> with the credentials of the user signed in to the console, so no access keys are needed.</li>
<li>Comes with the <b>AWS CLI</b>, Python, Node.js, git, pip and more. Offers Bash, PowerShell and Z shell.</li>
<li><b>1 GB of persistent storage per Region</b> in your home directory. Files outside <code>$HOME</code> are lost when the session ends.</li>
<li><b>No additional charge</b>. You pay only for the AWS resources you create with it.</li>
</ul>`],
    ["srm", "Shared Responsibility Model", `
<div class="two">
<div class="callout"><b>AWS: security OF the cloud</b><br>Physical data centers and facilities, hardware, the global network, Regions/AZs/edge locations, the host OS and virtualization layer (hypervisor), and the software of managed services. Also physical destruction of storage media.</div>
<div class="callout warn"><b>Customer: security IN the cloud</b><br>Customer data, IAM (users, roles, permissions), <b>guest OS</b> updates and patches (on EC2), applications, <b>security group</b> and firewall configuration, network and encryption settings (client-side and server-side), and protecting network traffic.</div>
</div>
<p><b>Shared controls</b> (each side for its own layer): <b>patch management</b>, <b>configuration management</b>, <b>awareness and training</b>.</p>
<table>
<tr><th>Service type</th><th>Example</th><th>Customer manages</th></tr>
<tr><td>Infrastructure (IaaS)</td><td>EC2, EBS, VPC</td><td>Guest OS, patches, apps, security groups, data</td></tr>
<tr><td>Container / managed</td><td>RDS, Elastic Beanstalk</td><td>Data, users, firewall rules, settings. AWS patches the OS and DB engine.</td></tr>
<tr><td>Abstracted / serverless</td><td>S3, DynamoDB, Lambda</td><td>Data, access policies (IAM, bucket policy), function code</td></tr>
</table>
<p class="tip">The more <b>managed</b> the service, the more AWS takes on. But <b>your data and who can access it are always your responsibility</b>.</p>`]
  ],
  qs: [
    ["aws", "Whichever access method you use (console, CLI or SDK), how do requests ultimately reach AWS services?", ["Through email to AWS Support", "As authenticated API calls over HTTPS", "Through a VPN only", "Through physical access to data centers"], 1, "The console, CLI and SDKs are all front ends that make authenticated AWS API calls over HTTPS."],
    ["aws", "Which statement about AWS is TRUE?", ["AWS offers only virtual servers", "AWS offers 200+ services that can be combined like building blocks", "AWS services can only be used from inside your own data center", "Every AWS service requires a long-term contract"], 1, "AWS has 200+ on-demand services across compute, storage, databases, networking, analytics, ML and more."],
    ["console", "Which AWS access method provides a web-based graphical user interface?", ["AWS CLI", "AWS SDK", "AWS Management Console", "AWS CloudFormation"], 2, "The Management Console is the browser-based GUI. The CLI is command-line, and SDKs are code libraries."],
    ["console", "What is AWS Console Home?", ["A command-line tool", "A customisable landing page with widgets such as Recently visited, AWS Health and Cost and usage", "A billing-only dashboard", "A mobile app for SSH"], 1, "Console Home is the first page after sign-in. You can add, remove and rearrange its widgets."],
    ["console", "A team needs to launch one test EC2 instance, once, with the least preparation. Which access method is MOST suitable?", ["AWS SDK in Java", "AWS Management Console", "An AWS CloudFormation template", "An AWS CLI script with loops"], 1, "For one-off tasks the point-and-click console needs no setup. Scripts and templates pay off for repeated work."],
    ["console", "Which task is the AWS Management Console LEAST suited for?", ["Exploring a new service visually", "Checking AWS Health and cost widgets", "Running the same 500-step provisioning job every night, unattended", "Launching a single test instance"], 2, "Repeatable, unattended automation belongs in the CLI, SDKs or infrastructure as code, not in manual console clicks."],
    ["cli", "An administrator wants to automate daily tasks with shell scripts run from a terminal. Which tool is BEST?", ["AWS CLI", "AWS Management Console", "Console Home widgets", "AWS Artifact"], 0, "The AWS CLI controls many AWS services from the command line and can be automated with scripts."],
    ["cli", "Which credentials does an IAM user need to use the AWS CLI or an SDK?", ["Username and password", "Access key ID and secret access key", "A key pair (.pem file)", "An MFA device only"], 1, "Programmatic access uses an access key ID and secret access key, or temporary role credentials. A .pem key pair is for SSH into EC2."],
    ["cli", "Which command sets up the AWS CLI with your access keys, default Region and output format?", ["aws init", "aws configure", "aws login --keys", "aws setup-region"], 1, "aws configure prompts for the access key ID, secret access key, default Region and output format."],
    ["cli", "Which AWS CLI command lists your Amazon S3 buckets?", ["aws s3 ls", "aws list-buckets --console", "aws ec2 describe-buckets", "s3 show all"], 0, "aws s3 ls lists buckets. aws s3 ls s3://bucket-name lists the objects inside a bucket."],
    ["sdk", "A developer wants their Python application to upload files to Amazon S3. What should they use?", ["The AWS Management Console", "The AWS SDK for Python (Boto3)", "AWS CloudShell only", "Amazon CloudFront"], 1, "SDKs let applications call AWS APIs from code. Boto3 is the AWS SDK for Python."],
    ["sdk", "What is a key benefit of using an AWS SDK instead of calling the raw HTTP API yourself?", ["SDKs make AWS services free", "SDKs handle request signing, retries and serialisation in your programming language", "SDKs work without any credentials", "SDKs bypass IAM permissions"], 1, "SDKs wrap the API with language-native functions and handle authentication (signing), retries and errors."],
    ["region", "A student launched an EC2 instance in the Mumbai Region, but today the EC2 console shows no instances. What is the MOST likely reason?", ["The instance was deleted automatically", "The console's Region selector is set to a different Region", "EC2 instances are hidden after 24 hours", "The student must use the CLI to see instances"], 1, "Most resources are Regional. The console shows only the resources in the Region selected at the top right."],
    ["region", "Which service shows 'Global' in the console Region selector because it is not tied to a single Region?", ["Amazon EC2", "AWS IAM", "Amazon EBS", "Amazon RDS"], 1, "IAM is a global service. Users, groups, roles and policies apply across all Regions."],
    ["shell", "Which statement about AWS CloudShell is TRUE?", ["It requires installing the AWS CLI on your laptop", "It is a browser-based, pre-authenticated shell with the AWS CLI already installed", "It costs extra per hour of use", "It can only be used in us-east-1"], 1, "CloudShell runs in the browser from the console, uses your console credentials, has common tools installed, and has no extra charge."],
    ["shell", "Which credentials does AWS CloudShell use by default?", ["Access keys you must paste in every time", "The credentials of the user signed in to the console", "The root user's password", "A new key pair"], 1, "CloudShell is pre-authenticated with the identity you used to sign in to the console."],
    ["shell", "How much persistent home-directory storage does AWS CloudShell give you?", ["None, everything is lost", "1 GB per AWS Region", "100 GB per account", "Unlimited"], 1, "CloudShell gives 1 GB of persistent storage per Region in your home directory."],
    ["srm", "Under the Shared Responsibility Model, who patches the guest operating system on an Amazon EC2 instance?", ["AWS", "The customer", "Both equally", "The AMI vendor"], 1, "EC2 is IaaS. The customer manages the guest OS (updates and patches), the applications, and the security group configuration."],
    ["srm", "Which is an AWS responsibility under the Shared Responsibility Model?", ["Configuring security groups", "Encrypting customer data", "Physical security of data centers", "Managing IAM user permissions"], 2, "AWS is responsible for security OF the cloud: facilities, hardware, network and virtualization infrastructure."],
    ["srm", "Which of these is a SHARED control between AWS and the customer?", ["Physical and environmental controls", "Patch management", "Customer data classification", "Data center access logs"], 1, "Patch management, configuration management, and awareness and training are shared. AWS patches the infrastructure, customers patch their guest OS and apps."],
    ["srm", "Choose TWO customer responsibilities when using Amazon EC2.", ["Network infrastructure", "Maintaining the AMI and guest OS they use", "The virtualization layer", "Physical hardware", "Security group and configuration settings"], [1, 4], "Customers own the guest OS, AMIs, applications and configuration such as security groups. AWS owns the network, hardware and hypervisor."],
    ["srm", "For Amazon RDS, who patches the database engine software?", ["The customer", "AWS", "A third-party DBA", "Nobody, it is never patched"], 1, "RDS is a managed service, so AWS patches the OS and the DB engine. The customer manages the data, users and settings such as security groups."],
    ["srm", "'Security OF the cloud' refers to:", ["Customers encrypting their own data", "AWS protecting the infrastructure that runs all AWS services", "Customers configuring firewalls", "Third-party auditors reviewing applications"], 1, "Security OF the cloud is AWS's job (the infrastructure). Security IN the cloud is the customer's job (what you put in the cloud and how you configure it)."],
    ["srm", "Who is responsible for making sure an Amazon S3 bucket is not publicly readable?", ["AWS", "The customer", "Amazon CloudFront", "AWS Support"], 1, "Access control (bucket policies, Block Public Access) is security IN the cloud, so it's the customer's responsibility."],
    ["srm", "Who is responsible for creating IAM users and granting them least-privilege permissions?", ["AWS", "The customer", "AWS Support", "The internet service provider"], 1, "Identity and access management configuration is always the customer's responsibility."],
    ["srm", "With AWS Lambda, which is the CUSTOMER's responsibility?", ["Patching the OS that runs the functions", "Scaling the underlying servers", "The function code and the IAM permissions it uses", "Physical host maintenance"], 2, "Lambda is serverless. AWS manages the servers, OS and runtime patching, and you own your code, data and permissions."],
    ["srm", "Who securely destroys failed storage devices at the end of their life?", ["The customer", "AWS", "The device manufacturer", "No one"], 1, "Hardware lifecycle, including media sanitisation and destruction, is part of AWS's physical security."],
  ]
});

M({
  id: 3, title: "Cloud Delivery Model, Deployment Model & AWS CAF", short: "Cloud / hybrid / on-premises, CAF six perspectives & phases",
  topics: [
    ["deploy", "Cloud deployment models", `
<table>
<tr><th>AWS model</th><th>What it means</th><th>Example</th></tr>
<tr><td><b>Cloud</b> (cloud-native, "all-in")</td><td>Every part of the application runs in the cloud, either built there or migrated</td><td>A startup running fully on AWS</td></tr>
<tr><td><b>Hybrid</b></td><td>Cloud resources are <b>connected</b> to existing on-premises infrastructure</td><td>Core database on-premises, analytics in AWS, linked by VPN or Direct Connect</td></tr>
<tr><td><b>On-premises</b> (private cloud)</td><td>Resources in your <b>own data center</b>, using virtualization and resource-management tools</td><td>A VMware private cloud</td></tr>
</table>
<p><b>NIST deployment models:</b> <b>Public</b> (open to the general public, e.g. AWS), <b>Private</b> (a single organisation), <b>Community</b> (shared by organisations with common concerns such as compliance), and <b>Hybrid</b> (two or more of these joined together).</p>
<p><b>Delivery (service) models</b> are IaaS, PaaS and SaaS: <i>what</i> you get. Deployment models are <i>where</i> it runs. Service models are covered in Module 4.</p>`],
    ["caf", "AWS CAF: purpose, domains & phases", `
<p>The <b>AWS Cloud Adoption Framework (AWS CAF)</b> uses AWS's experience and best practices to help organisations <b>digitally transform and accelerate business outcomes</b> through innovative use of AWS. It finds gaps in skills and processes and organises guidance into <b>six perspectives</b>, each with <b>foundational capabilities</b>.</p>
<p><b>Transformation domains</b>: Technology → Process → Organization → Product.</p>
<table>
<tr><th>Phase</th><th>Goal</th></tr>
<tr><td>1. <b>Envision</b></td><td>Show how the cloud will accelerate business outcomes. Identify and prioritise transformation opportunities.</td></tr>
<tr><td>2. <b>Align</b></td><td>Find capability gaps and cross-organisational dependencies. Align stakeholders and plan to improve readiness.</td></tr>
<tr><td>3. <b>Launch</b></td><td>Deliver <b>pilot</b> initiatives in production and show incremental business value.</td></tr>
<tr><td>4. <b>Scale</b></td><td>Expand pilots to the desired scale and make sure the benefits are realised and sustained.</td></tr>
</table>
<p class="tip">Phase order: <b>E-A-L-S</b>, "Every Adoption Lifts Sales".</p>`],
    ["cafb", "CAF business perspectives: Business, People, Governance", `
<table>
<tr><th>Perspective</th><th>Focus</th><th>Example capabilities</th><th>Stakeholders</th></tr>
<tr><td><b>Business</b></td><td>Make sure cloud investments accelerate digital transformation ambitions and business outcomes</td><td>Strategy management, <b>portfolio management</b>, innovation management, product management, data monetisation, business insight</td><td>CEO, CFO, COO, CIO, CTO</td></tr>
<tr><td><b>People</b></td><td>The bridge between technology and business. Evolve a culture of continuous growth and learning.</td><td><b>Culture evolution</b>, transformational leadership, <b>cloud fluency</b> (training), workforce transformation, change acceleration, organisation design</td><td><b>CHRO</b>, HR, CIO, COO, people managers</td></tr>
<tr><td><b>Governance</b></td><td>Orchestrate cloud initiatives while <b>maximising benefits and minimising risk</b></td><td>Program and project management, benefits management, <b>risk management</b>, <b>cloud financial management</b>, application portfolio management, data governance</td><td>CFO, CDO, CRO, CIO, transformation officer</td></tr>
</table>`],
    ["caft", "CAF technical perspectives: Platform, Security, Operations", `
<table>
<tr><th>Perspective</th><th>Focus</th><th>Example capabilities</th><th>Stakeholders</th></tr>
<tr><td><b>Platform</b></td><td>Build an enterprise-grade, scalable, <b>hybrid cloud platform</b>. Modernise workloads.</td><td>Platform architecture, data architecture, platform engineering, provisioning and orchestration, modern app development, <b>CI/CD</b></td><td>CTO, enterprise architects, engineers</td></tr>
<tr><td><b>Security</b></td><td>Achieve the <b>confidentiality, integrity and availability</b> of data and workloads</td><td>Security governance, <b>IAM</b>, <b>threat detection</b>, vulnerability management, infrastructure protection, data protection, <b>incident response</b></td><td><b>CISO</b>, CCO, internal audit, security engineers</td></tr>
<tr><td><b>Operations</b></td><td>Deliver cloud services at the level <b>agreed with the business</b></td><td><b>Observability</b>, event management, <b>incident and problem management</b>, change and release, performance and capacity, patch management</td><td>IT operations managers, SREs, IT service managers</td></tr>
</table>
<p class="tip">Business side = <b>B-P-G</b> ("Big People Govern"). Technical side = <b>P-S-O</b> ("Platform, Security, Operations"). <i>Note:</i> "security incident response" belongs to <b>Security</b>, while IT "incident and problem management" belongs to <b>Operations</b>.</p>`]
  ],
  qs: [
    ["deploy", "A company builds a new application where every component runs in AWS. Which deployment model is this?", ["Hybrid", "On-premises", "Cloud (cloud-native)", "Community"], 2, "A cloud (all-in) deployment runs every part of the application in the cloud."],
    ["deploy", "A bank keeps its core database in its own data center but runs analytics in AWS, connected over a VPN. Which deployment model is this?", ["Cloud", "Hybrid", "On-premises", "Public"], 1, "Hybrid connects cloud resources to existing on-premises infrastructure."],
    ["deploy", "Deploying resources in your own data center with virtualization and resource-management tools is called:", ["Public cloud", "Hybrid cloud", "On-premises / private cloud", "SaaS"], 2, "On-premises deployment, often called private cloud, uses virtualization in your own data center."],
    ["deploy", "Which NIST deployment model is shared by several organisations with common concerns, such as the same compliance rules?", ["Community cloud", "Public cloud", "Private cloud", "Hybrid cloud"], 0, "A community cloud is provisioned for the exclusive use of a community of organisations with shared concerns."],
    ["deploy", "What is the difference between a deployment model and a delivery (service) model?", ["They mean the same thing", "Deployment model = where the infrastructure runs (cloud, hybrid, on-prem); delivery model = what is provided (IaaS, PaaS, SaaS)", "Deployment model = pricing; delivery model = Region", "Deployment models only apply to databases"], 1, "Cloud, hybrid and on-premises describe where things run. IaaS, PaaS and SaaS describe how much of the stack the provider manages."],
    ["caf", "What is the purpose of the AWS Cloud Adoption Framework (AWS CAF)?", ["To calculate monthly AWS bills", "To give guidance and best practices that help organisations plan and accelerate cloud adoption and digital transformation", "To list all AWS Regions", "To replace the Shared Responsibility Model"], 1, "AWS CAF uses AWS's experience to help you digitally transform and accelerate business outcomes with the cloud."],
    ["caf", "How many perspectives does the AWS CAF have?", ["Four", "Five", "Six", "Seven"], 2, "Six: Business, People, Governance, Platform, Security and Operations."],
    ["caf", "What is the correct order of the AWS CAF cloud transformation phases?", ["Align → Envision → Scale → Launch", "Envision → Align → Launch → Scale", "Launch → Envision → Align → Scale", "Plan → Build → Run → Optimise"], 1, "Envision (find opportunities) → Align (gaps and dependencies) → Launch (pilots in production) → Scale (expand the pilots)."],
    ["caf", "In which CAF phase do you deliver pilot initiatives in production and show incremental business value?", ["Envision", "Align", "Launch", "Scale"], 2, "Launch is about pilots in production. Scale then expands them to the desired scale."],
    ["caf", "Which list shows the four AWS CAF transformation domains?", ["Technology, Process, Organization, Product", "Compute, Storage, Database, Network", "Plan, Build, Test, Run", "IaaS, PaaS, SaaS, FaaS"], 0, "Transformation happens across Technology, Process, Organization and Product."],
    ["caf", "In which CAF phase do you identify capability gaps and cross-organisational dependencies and align stakeholders?", ["Envision", "Align", "Launch", "Scale"], 1, "Align finds gaps and dependencies and builds stakeholder alignment before pilots launch."],
    ["cafb", "Which THREE AWS CAF perspectives focus on business capabilities?", ["Business, People, Governance", "Platform, Security, Operations", "Business, Platform, Security", "People, Operations, Governance"], 0, "Business, People and Governance are business-focused. Platform, Security and Operations are technical."],
    ["cafb", "Which CAF perspective makes sure cloud investments accelerate digital transformation ambitions and business outcomes?", ["People", "Business", "Platform", "Operations"], 1, "The Business perspective (CEO, CFO, COO, CIO, CTO) ties cloud investments to business outcomes."],
    ["cafb", "Which CAF perspective covers culture, organisational structure, leadership and workforce skills (cloud fluency)?", ["Governance", "People", "Operations", "Security"], 1, "The People perspective is the bridge between technology and business. It focuses on culture and workforce transformation."],
    ["cafb", "Cloud financial management and risk management belong to which CAF perspective?", ["Business", "Governance", "Platform", "Operations"], 1, "Governance orchestrates cloud initiatives to maximise benefits and minimise risk. It includes cloud financial management, risk and benefits management."],
    ["cafb", "Which stakeholder would MOST likely lead the People perspective?", ["Chief Information Security Officer", "Chief Human Resources Officer", "Site reliability engineer", "Cloud architect"], 1, "People perspective stakeholders include the CHRO, HR leaders and people managers."],
    ["caft", "Which THREE CAF perspectives focus on technical capabilities?", ["Business, People, Governance", "Platform, Security, Operations", "People, Platform, Business", "Governance, Security, Business"], 1, "Platform, Security and Operations are the technical perspectives."],
    ["caft", "Which CAF perspective helps build an enterprise-grade, scalable hybrid cloud platform and modernise workloads, including CI/CD?", ["Platform", "Operations", "Security", "People"], 0, "The Platform perspective covers platform and data architecture, modern application development and CI/CD."],
    ["caft", "Identity and access management, threat detection and incident response are capabilities of which CAF perspective?", ["Operations", "Governance", "Security", "Platform"], 2, "The Security perspective protects the confidentiality, integrity and availability of data and workloads."],
    ["caft", "Which CAF perspective makes sure cloud services are delivered at the level agreed with the business, through monitoring and incident and problem management?", ["Platform", "Operations", "Business", "People"], 1, "The Operations perspective covers observability, event management, incident and problem management, and change and release management."],
  ]
});
