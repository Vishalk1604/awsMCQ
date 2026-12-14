/* Modules 4–6 */
M({
  id: 4, title: "Cloud Service Models – IaaS, PaaS, SaaS", short: "Service models, who manages what, AWS examples, cloud concepts",
  topics: [
    ["iaas", "IaaS – Infrastructure as a Service", `
<p>Provides the <b>basic building blocks</b> of cloud IT: virtual servers, networking and storage. It gives the <b>highest level of flexibility and management control</b> and is the closest to traditional on-premises IT.</p>
<ul><li><b>You manage:</b> the OS, patches, runtime, middleware, applications and data.</li>
<li><b>Provider manages:</b> the physical servers, storage, networking and virtualization.</li>
<li><b>AWS examples:</b> <b>Amazon EC2</b>, <b>Amazon VPC</b>, <b>Amazon EBS</b>.</li>
<li>Choose IaaS when you need OS-level control: custom kernels, legacy apps, special software.</li></ul>`],
    ["paas", "PaaS – Platform as a Service", `
<p>Removes the need to manage the underlying infrastructure (hardware <b>and operating system</b>). You focus on <b>deploying and managing your applications</b>.</p>
<ul><li><b>You manage:</b> the application code and data.</li>
<li><b>Provider manages:</b> the OS, patching, runtime, capacity provisioning, load balancing and scaling.</li>
<li><b>AWS examples:</b> <b>AWS Elastic Beanstalk</b>. <b>Amazon RDS</b> (a managed database) is usually also classed as PaaS.</li></ul>`],
    ["saas", "SaaS – Software as a Service", `
<p>A <b>completed product</b> that the provider runs and manages. You don't think about infrastructure or maintenance, only about how you use the software.</p>
<ul><li><b>You manage:</b> only your own data, users and settings.</li>
<li><b>Examples:</b> <b>Amazon WorkMail</b>, Amazon Chime, Amazon WorkDocs, Gmail, Microsoft 365, Salesforce, Zoom.</li>
<li>Lowest management effort, least control.</li></ul>`],
    ["models", "Comparing the models: who manages what", `
<table class="stack">
<tr><th>Layer</th><th>On-prem</th><th>IaaS</th><th>PaaS</th><th>SaaS</th></tr>
<tr><td>Data & access</td><td class="you">You</td><td class="you">You</td><td class="you">You</td><td class="you">You</td></tr>
<tr><td>Applications</td><td class="you">You</td><td class="you">You</td><td class="you">You</td><td class="aws">Provider</td></tr>
<tr><td>Runtime / middleware</td><td class="you">You</td><td class="you">You</td><td class="aws">Provider</td><td class="aws">Provider</td></tr>
<tr><td>Operating system</td><td class="you">You</td><td class="you">You</td><td class="aws">Provider</td><td class="aws">Provider</td></tr>
<tr><td>Virtualization</td><td class="you">You</td><td class="aws">Provider</td><td class="aws">Provider</td><td class="aws">Provider</td></tr>
<tr><td>Servers, storage, network</td><td class="you">You</td><td class="aws">Provider</td><td class="aws">Provider</td><td class="aws">Provider</td></tr>
</table>
<p class="tip">Control: IaaS &gt; PaaS &gt; SaaS. Management effort: IaaS &gt; PaaS &gt; SaaS. Pizza analogy: IaaS = take-and-bake, PaaS = delivery, SaaS = dining out.</p>`],
    ["faas", "FaaS / serverless as a model", `
<p><b>Function as a Service (FaaS)</b> is a serverless model. You upload <b>functions</b>, and the provider runs them in response to events and bills per request and duration. There are no servers to manage and no idle cost. <b>AWS Lambda</b> is AWS's FaaS. It is often grouped with PaaS but is more abstracted. More in Module 8.</p>`],
    ["concepts", "Key cloud architecture concepts", `
<table>
<tr><th>Term</th><th>Meaning</th></tr>
<tr><td><b>Scalability</b></td><td>Ability to handle growth by adding resources. <b>Scale up / vertical</b> = a bigger instance. <b>Scale out / horizontal</b> = more instances.</td></tr>
<tr><td><b>Elasticity</b></td><td><b>Automatically</b> scaling out <b>and in</b> to match demand, so you never pay for idle capacity (e.g. Auto Scaling).</td></tr>
<tr><td><b>High availability</b></td><td>The system stays operational with <b>minimal downtime</b> by removing single points of failure (e.g. Multi-AZ). A short interruption is possible.</td></tr>
<tr><td><b>Fault tolerance</b></td><td>Keeps working <b>without interruption</b> even when components fail (built-in redundancy).</td></tr>
<tr><td><b>Decoupling</b></td><td>Reducing dependencies between components so a failure or change in one doesn't cascade (e.g. queues such as SQS).</td></tr>
<tr><td><b>Agility</b></td><td>Speed of getting resources and experimenting.</td></tr>
</table>`]
  ],
  qs: [
    ["iaas", "Amazon EC2 is an example of which service model?", ["SaaS", "PaaS", "IaaS", "FaaS"], 2, "EC2 provides virtual servers: infrastructure you control from the OS upwards."],
    ["iaas", "In the IaaS model, which layers does the customer manage?", ["Only the data", "Operating system, runtime, applications and data", "Physical servers and networking", "Nothing, the provider manages everything"], 1, "In IaaS the provider manages virtualization, servers, storage and networking. You manage the OS and everything above it."],
    ["iaas", "A company migrating a legacy application needs custom kernel modules and full control of the OS. Which model should it choose?", ["SaaS", "PaaS", "IaaS (e.g. Amazon EC2)", "FaaS"], 2, "Only IaaS gives the full OS-level control needed for a custom kernel configuration."],
    ["iaas", "Amazon VPC and Amazon EBS are examples of:", ["IaaS", "PaaS", "SaaS", "FaaS"], 0, "Networking (VPC) and block storage (EBS) are basic infrastructure building blocks, so they're IaaS."],
    ["paas", "A team uploads application code, and the provider handles OS patching, capacity provisioning and load balancing. Which model is this?", ["IaaS", "PaaS", "SaaS", "On-premises"], 1, "PaaS removes the need to manage the underlying infrastructure, so you can focus on deploying and managing applications."],
    ["paas", "AWS Elastic Beanstalk is BEST described as:", ["IaaS", "PaaS", "SaaS", "A database service"], 1, "Elastic Beanstalk is PaaS. You upload code, and it handles deployment, capacity, load balancing, scaling and health monitoring."],
    ["paas", "A startup's developers want to focus only on writing a web app, not on managing servers or OS patches. Which AWS service fits BEST?", ["Amazon EC2", "AWS Elastic Beanstalk", "Amazon VPC", "Amazon EBS"], 1, "Elastic Beanstalk (PaaS) manages the platform, so developers just deploy code."],
    ["paas", "Amazon RDS, where AWS manages the OS and database engine patching, is MOST commonly classified as:", ["IaaS", "PaaS (managed service)", "SaaS", "On-premises"], 1, "RDS is a managed platform for databases. You manage the data and settings, not the servers or OS."],
    ["saas", "A completed product that the provider runs and manages, which end users simply use, is:", ["IaaS", "PaaS", "SaaS", "Hybrid cloud"], 2, "With SaaS you don't think about how the service is maintained, only about how you use it."],
    ["saas", "Which of these is a SaaS offering?", ["Amazon EC2", "Amazon VPC", "AWS Elastic Beanstalk", "Amazon WorkMail"], 3, "Amazon WorkMail is a managed business email service, a finished application for end users."],
    ["saas", "Even in a SaaS model, what stays the customer's responsibility?", ["Patching servers", "Managing the hypervisor", "Their own data and user access settings", "Physical security"], 2, "You always own your data and decide who can access it, whatever the service model."],
    ["saas", "Gmail, Microsoft 365 and Salesforce are examples of:", ["IaaS", "PaaS", "SaaS", "FaaS"], 2, "These are complete applications delivered over the internet, so they're SaaS."],
    ["models", "Which cloud service model gives the customer the MOST control over networking, storage and the operating system?", ["SaaS", "PaaS", "IaaS", "FaaS"], 2, "IaaS gives the highest level of flexibility and management control."],
    ["models", "Which service model needs the LEAST management effort from the customer?", ["IaaS", "PaaS", "SaaS", "On-premises"], 2, "With SaaS the provider runs everything. You just use the software and manage your own data and users."],
    ["models", "In PaaS, who is responsible for patching the operating system?", ["The customer", "The provider", "Nobody", "The end users"], 1, "In PaaS the provider manages the OS and runtime. The customer manages the application and data."],
    ["faas", "AWS Lambda is MOST accurately categorised as:", ["IaaS", "Function as a Service (serverless compute)", "SaaS", "Bare-metal hosting"], 1, "Lambda runs code in response to events without you provisioning or managing servers. That's serverless, or FaaS."],
    ["concepts", "Reducing dependencies between components so a failure in one doesn't cascade to the others is called:", ["Integration", "Decoupling", "Aggregation", "Segregation"], 1, "Decoupling, for example with queues, makes architectures more resilient."],
    ["concepts", "What is the difference between scalability and elasticity?", ["They are identical", "Scalability is the ability to grow by adding resources; elasticity is automatically scaling out AND in to match demand", "Elasticity only applies to storage", "Scalability means reducing cost"], 1, "Elasticity adds automatic, two-way matching of capacity to demand."],
    ["concepts", "A system that keeps operating without interruption even when a component fails is:", ["Elastic", "Fault tolerant", "Agile", "Serverless"], 1, "Fault tolerance means no interruption on failure. High availability means minimal downtime."],
    ["concepts", "Replacing a t3.small instance with a larger t3.xlarge instance to handle more load is an example of:", ["Horizontal scaling (scale out)", "Vertical scaling (scale up)", "Decoupling", "Fault tolerance"], 1, "Making a single resource bigger is vertical scaling. Adding more instances is horizontal scaling."],
    ["concepts", "Running an application in two Availability Zones so it stays up if one data center fails mainly improves:", ["High availability", "Agility", "Measured service", "Vertical scaling"], 0, "Removing single points of failure, for example with Multi-AZ, gives high availability."],
  ]
});

M({
  id: 5, title: "AWS Global Infrastructure", short: "Regions, AZs, edge locations, Local Zones, choosing a Region",
  topics: [
    ["region", "Regions", `
<ul>
<li>A <b>Region</b> is a physical, geographic area (e.g. <code>ap-south-1</code> Mumbai, <code>us-east-1</code> N. Virginia) that contains <b>multiple isolated Availability Zones</b>. New Regions have <b>at least 3 AZs</b>.</li>
<li>Regions are <b>isolated from each other</b> for fault tolerance and stability. Data is <b>not replicated across Regions automatically</b>. It stays in the Region you choose unless you copy it.</li>
<li>For disaster recovery from a <b>Region-wide</b> failure, deploy in <b>multiple Regions</b>.</li>
<li>AWS runs 30+ Regions worldwide, and more are announced regularly.</li>
</ul>`],
    ["az", "Availability Zones & data centers", `
<ul>
<li>An <b>Availability Zone (AZ)</b> is <b>one or more discrete data centers</b> with <b>redundant power, networking and connectivity</b>.</li>
<li>The AZs in a Region are physically separated by a meaningful distance (miles apart, within about 100 km) so a fire, flood or power failure in one doesn't affect the others.</li>
<li>They are linked by <b>high-bandwidth, low-latency, fully redundant private fiber</b>, so synchronous replication is possible.</li>
<li>Naming: Region code + letter, e.g. <code>ap-south-1a</code>, <code>ap-south-1b</code>.</li>
<li><b>Best practice: deploy across multiple AZs for high availability.</b></li>
<li>Data centers hold the servers. Their locations are not disclosed, and they are built for security and redundancy.</li>
</ul>`],
    ["edge", "Edge locations, CloudFront PoPs & regional edge caches", `
<ul>
<li><b>Points of Presence (PoPs)</b> are hundreds of <b>edge locations</b> plus <b>regional edge caches</b> in cities worldwide, far more numerous than Regions.</li>
<li>Used by <b>Amazon CloudFront</b> (CDN: caches content close to users for low latency) and <b>Amazon Route 53</b> (DNS). Also used by S3 Transfer Acceleration, AWS Shield and AWS WAF.</li>
<li><b>Regional edge caches</b> sit <b>between your origin and the edge locations</b>. They have a larger cache, so less-popular content stays cached longer and fewer requests go back to the origin.</li>
<li>You cannot launch EC2 instances in an edge location.</li>
</ul>`],
    ["ext", "Local Zones, Wavelength Zones & Outposts", `
<table>
<tr><th>Option</th><th>What it is</th><th>Use for</th></tr>
<tr><td><b>Local Zones</b></td><td>An extension of a Region that places compute, storage and database services <b>closer to large population and industry centers</b></td><td><b>Single-digit millisecond latency</b>: media rendering, real-time gaming, live video</td></tr>
<tr><td><b>Wavelength Zones</b></td><td>AWS infrastructure inside telecom providers' <b>5G networks</b></td><td>Ultra-low-latency mobile and 5G apps</td></tr>
<tr><td><b>AWS Outposts</b></td><td>AWS-managed racks and servers installed <b>in your own data center</b></td><td>Hybrid workloads with data-residency or local-processing needs</td></tr>
</table>`],
    ["select", "Choosing a Region: 4 factors", `
<ol>
<li><b>Compliance, data governance and legal requirements.</b> Example: a law says data must stay in India.</li>
<li><b>Proximity to customers (latency).</b> Closer means faster responses.</li>
<li><b>Available services and features.</b> Not every service or new feature is in every Region.</li>
<li><b>Pricing.</b> The same service can cost different amounts in different Regions (local taxes, power, land).</li>
</ol>
<p class="tip">Compliance usually comes first. If the law requires it, that decides the Region.</p>`],
    ["cat", "AWS service categories & service scope", `
<p><b>Main categories:</b> Compute (EC2, Lambda, Elastic Beanstalk) · Storage (S3, EBS, EFS, FSx, Glacier, Storage Gateway, AWS Backup) · Database (RDS, Aurora, DynamoDB) · Networking & Content Delivery (VPC, CloudFront, Route 53) · Security, Identity & Compliance (IAM, KMS, Shield, WAF) · Management & Governance (CloudWatch, CloudTrail, Config) · Migration & Transfer (DataSync, DMS) · Analytics · Machine Learning · Containers · Cloud Financial Management (Cost Explorer, Budgets).</p>
<table>
<tr><th>Scope</th><th>Examples</th></tr>
<tr><td><b>Global</b></td><td>IAM, Route 53, CloudFront, AWS Organizations</td></tr>
<tr><td><b>Regional</b></td><td>S3 buckets, EFS, RDS, Lambda, DynamoDB, VPC, AMIs, snapshots</td></tr>
<tr><td><b>AZ-scoped</b></td><td>EC2 instances, EBS volumes, subnets</td></tr>
</table>`]
  ],
  qs: [
    ["region", "What is an AWS Region?", ["A single data center", "A physical geographic location containing multiple isolated Availability Zones", "A CloudFront cache location", "A group of AWS accounts"], 1, "Each Region is a separate geographic area with several isolated, physically separate AZs."],
    ["region", "A company needs its application to survive the failure of an ENTIRE Region. What should it do?", ["Add more AZs in the same Region", "Deploy in two or more separate AWS Regions", "Use larger EC2 instances", "Enable S3 versioning"], 1, "Regions are isolated from each other, so a multi-Region deployment protects against a Region-wide event."],
    ["region", "In the AZ name 'ap-south-1a', what does 'ap-south-1' represent?", ["The edge location", "The Region code", "The data center ID", "The account ID"], 1, "The Region code (ap-south-1 is Mumbai) is followed by a letter that identifies the AZ."],
    ["region", "Is data stored in one AWS Region automatically replicated to other Regions?", ["Yes, always", "No, data stays in the Region unless you explicitly copy or replicate it", "Only for EC2", "Only on weekends"], 1, "Regions are isolated. Cross-Region copies happen only when you configure them, for example S3 Cross-Region Replication or snapshot copy."],
    ["az", "An Availability Zone consists of:", ["Exactly one server rack", "One or more discrete data centers with redundant power, networking and connectivity", "All data centers in a country", "Edge locations in a city"], 1, "An AZ is one or more data centers with redundant power, networking and connectivity within a Region."],
    ["az", "What is the minimum number of Availability Zones in a newly launched AWS Region?", ["One", "Two", "Three", "Six"], 2, "AWS designs new Regions with at least three physically separate AZs."],
    ["az", "How should you architect an application to stay available if one data center fails?", ["Use a bigger instance type", "Deploy across multiple Availability Zones", "Use multiple edge locations", "Store data on instance store"], 1, "Multi-AZ deployment is the standard way to get high availability within a Region."],
    ["az", "How are the Availability Zones within a Region connected?", ["Over the public internet", "Through high-bandwidth, low-latency, redundant private fiber", "By satellite links", "They are not connected"], 1, "AZs are interconnected with fully redundant, dedicated metro fiber for low-latency replication."],
    ["edge", "Edge locations are primarily used by which services?", ["Amazon EC2 and Amazon EBS", "Amazon CloudFront and Amazon Route 53", "Amazon RDS and DynamoDB", "AWS Lambda and Elastic Beanstalk"], 1, "Edge locations cache content (CloudFront) and answer DNS queries (Route 53) close to users."],
    ["edge", "What is a CloudFront regional edge cache?", ["A backup Region", "A caching layer between origin servers and edge locations, with a larger cache for less-popular content", "A type of EBS volume", "An Availability Zone used only for databases"], 1, "Regional edge caches hold content that isn't popular enough to stay at every edge location, which reduces trips to the origin."],
    ["edge", "Why are CloudFront Points of Presence spread across hundreds of cities worldwide?", ["To run EC2 instances closer to users", "To cache and deliver content closer to users with lower latency", "To store EBS snapshots", "To host AWS Regions"], 1, "PoPs (edge locations and regional edge caches) bring cached content close to viewers. You can't launch EC2 instances there."],
    ["ext", "A game studio needs single-digit millisecond latency for players in a large city far from the nearest Region. Which option fits BEST?", ["AWS Local Zones", "An additional Availability Zone", "Amazon S3 Glacier", "AWS Organizations"], 0, "Local Zones place compute, storage and database services closer to large population centers for single-digit millisecond latency."],
    ["ext", "Which option runs AWS infrastructure and services inside a customer's own data center?", ["AWS Local Zones", "AWS Wavelength", "AWS Outposts", "Edge locations"], 2, "AWS Outposts are AWS-managed racks installed on-premises for a consistent hybrid experience."],
    ["ext", "A mobile app needs ultra-low latency for users on 5G networks. Which infrastructure option is designed for this?", ["AWS Wavelength Zones", "AWS Outposts", "Regional edge caches", "S3 Glacier"], 0, "Wavelength embeds AWS compute and storage inside telecom providers' 5G networks."],
    ["select", "A law requires that customer data never leaves India. What should the company do?", ["Use an edge location in India", "Store and process the data in an AWS Region located in India", "Use only AWS global services", "Enable CloudFront geo-restriction"], 1, "Data residency (compliance) is a key Region-selection factor. Data stays in the Region you choose unless you move it."],
    ["select", "Which of the following is NOT one of the main factors for choosing an AWS Region?", ["Compliance with data governance and legal requirements", "Proximity to customers (latency)", "Available services and features", "The time zone of the account owner's office"], 3, "The four factors are compliance, latency (proximity), service availability and pricing."],
    ["select", "The same EC2 instance type costs more in one Region than in another. Which Region-selection factor does this relate to?", ["Compliance", "Pricing", "Latency", "Service availability"], 1, "Prices vary by Region because of local costs such as power, land and taxes."],
    ["select", "A company's preferred Region doesn't yet offer a new AWS service it needs. Which selection factor is this?", ["Pricing", "Service availability", "Latency", "Compliance"], 1, "Not every service or feature is available in every Region, so check the Regional service list."],
    ["cat", "Which service is Regional, not global?", ["AWS IAM", "Amazon Route 53", "Amazon CloudFront", "Amazon EFS"], 3, "EFS file systems live in a Region. IAM, Route 53 and CloudFront are global services."],
    ["cat", "Amazon CloudFront belongs to which AWS service category?", ["Compute", "Storage", "Networking & Content Delivery", "Database"], 2, "CloudFront is a content delivery network (CDN) in the Networking & Content Delivery category."],
    ["cat", "AWS Lambda and Amazon EC2 belong to which service category?", ["Compute", "Storage", "Analytics", "Management & Governance"], 0, "Both run your code or workloads, so they belong to the Compute category."],
    ["cat", "Which of these resources is scoped to a single Availability Zone?", ["An S3 bucket", "An IAM role", "An EBS volume", "A Route 53 hosted zone"], 2, "EBS volumes (and EC2 instances and subnets) live in one AZ. S3 is Regional, while IAM and Route 53 are global."],
  ]
});

M({
  id: 6, title: "Amazon EC2 & Launching EC2 Instances", short: "AMIs, instance types, key pairs, user data, security groups, lifecycle, connecting",
  topics: [
    ["compute", "Compute overview & Amazon EC2", `
<p><b>Amazon EC2 (Elastic Compute Cloud)</b> provides <b>resizable virtual servers (instances)</b> in the cloud. It is IaaS. You choose the OS, CPU, memory, storage and networking, launch in minutes, resize when needed, and pay only while instances run.</p>
<p>Compute options on AWS range from the most control to the least: <b>EC2 (virtual machines)</b> → containers (ECS/EKS/Fargate) → PaaS (Elastic Beanstalk) → serverless (Lambda).</p>`],
    ["ami", "AMIs (Amazon Machine Images)", `
<ul>
<li>An <b>AMI</b> is the <b>template</b> used to launch an instance. It contains:<br>• a <b>root volume template</b> (OS, application server, apps)<br>• <b>launch permissions</b> (who can use it)<br>• a <b>block device mapping</b> (which volumes to attach)</li>
<li>Sources: <b>Quick Start</b> (Amazon Linux, Ubuntu, Windows…), <b>My AMIs</b> (your own), <b>AWS Marketplace</b> (vendor, sometimes paid), <b>Community AMIs</b>.</li>
<li>AMIs are <b>Regional</b>. To use one in another Region, <b>copy</b> it there.</li>
<li>You can create your own AMI from a configured instance (a "golden image") or from an EBS snapshot.</li>
</ul>`],
    ["itype", "Instance type naming", `
<p><code>t3.micro</code>: <b>t</b> = family, <b>3</b> = generation, <b>micro</b> = size (nano &lt; micro &lt; small &lt; medium &lt; large &lt; xlarge &lt; 2xlarge…).</p>
<p>Extra letters are attributes: <code>m5<b>d</b></code> = local NVMe instance store, <code>c7<b>g</b></code> = AWS Graviton (ARM) processor, <code>r6<b>i</b></code> = Intel, <code>m6<b>a</b></code> = AMD, <code>c5<b>n</b></code> = enhanced networking.</p>
<p>To change the type of an EBS-backed instance: <b>stop → change instance type → start</b>. Families (General Purpose, Compute, Memory…) are covered in Module 7.</p>`],
    ["key", "Key pairs", `
<ul>
<li>A key pair = a <b>public key</b> (AWS places it on the instance) + a <b>private key</b> (you download it <b>once</b>).</li>
<li>Formats: <code>.pem</code> for OpenSSH (Linux, macOS, Windows 10+) and <code>.ppk</code> for PuTTY.</li>
<li>AWS does <b>not</b> keep the private key. If you lose it, you can't download it again.</li>
<li><b>Linux:</b> used to SSH in. <b>Windows:</b> used to <b>decrypt the Administrator password</b> for RDP.</li>
<li>A key pair controls logging in to the <b>OS</b>. It has nothing to do with AWS API permissions (that's IAM) or network access (that's security groups).</li>
</ul>`],
    ["ud", "User data & instance metadata", `
<ul>
<li><b>User data</b> is a script passed at launch that runs <b>as root on the first boot only</b> (by default). Used to <b>bootstrap</b> the instance: install updates and packages, start services. Limit 16 KB.</li>
</ul>
<pre>#!/bin/bash
yum update -y
yum install -y httpd
systemctl enable --now httpd
echo "Hello from $(hostname -f)" > /var/www/html/index.html</pre>
<ul><li><b>Instance metadata</b> (instance ID, AMI ID, IPs, IAM role credentials) is available from inside the instance at <code>http://169.254.169.254/latest/meta-data/</code> (IMDSv2 uses a session token).</li>
<li>To give an app on EC2 access to other AWS services, attach an <b>IAM role (instance profile)</b>. Never store access keys on the instance.</li></ul>`],
    ["sg", "Security groups", `
<ul>
<li>A <b>virtual firewall</b> that controls inbound and outbound traffic at the <b>instance (network interface)</b> level.</li>
<li><b>Stateful</b>: if a request is allowed in, the response is allowed out automatically.</li>
<li>Supports <b>allow rules only</b> (there are no deny rules). Anything not allowed is denied.</li>
<li>A new security group: <b>all inbound denied</b>, <b>all outbound allowed</b>.</li>
<li>Rules specify protocol, port and source (CIDR such as <code>203.0.113.5/32</code>, or another security group). Changes take effect <b>immediately</b>, even on running instances. One instance can have several SGs.</li>
</ul>
<table><tr><th>Port</th><th>Protocol</th></tr>
<tr><td>22</td><td>SSH (Linux)</td></tr><tr><td>3389</td><td>RDP (Windows)</td></tr><tr><td>80</td><td>HTTP</td></tr><tr><td>443</td><td>HTTPS</td></tr><tr><td>3306</td><td>MySQL</td></tr><tr><td>2049</td><td>NFS (EFS)</td></tr></table>`],
    ["life", "Instance lifecycle & billing", `
<p><code>pending → running ⇄ stopping → stopped</code> · <code>running → rebooting → running</code> · <code>shutting-down → terminated</code></p>
<table>
<tr><th>Action</th><th>What happens</th><th>Billing</th></tr>
<tr><td><b>Reboot</b></td><td>Same host. Keeps public IP, private IP and instance-store data.</td><td>Billing continues</td></tr>
<tr><td><b>Stop</b></td><td>Instance shuts down. EBS data is kept. On start it may move to a new host, the <b>public IPv4 address changes</b> (use an <b>Elastic IP</b> for a static one), and <b>instance-store data is lost</b>.</td><td>No instance charge. <b>EBS storage is still billed</b>.</td></tr>
<tr><td><b>Hibernate</b></td><td><b>RAM contents are saved to the (encrypted) EBS root volume</b>. On start, processes resume where they left off.</td><td>Like stop, plus EBS for the RAM image</td></tr>
<tr><td><b>Terminate</b></td><td>Permanently deleted. The root EBS volume is deleted by default (<i>DeleteOnTermination</i> = true). Can't be restarted.</td><td>Stops</td></tr>
</table>
<p>You are billed for instance usage while it is in the <b>running</b> state. Turn on <b>termination protection</b> to prevent accidental termination.</p>`],
    ["connect", "Connecting: EC2 Instance Connect, SSH, PuTTY, RDP", `
<ul>
<li><b>EC2 Instance Connect</b>: <b>browser-based SSH</b> from the console. It pushes a <b>one-time SSH public key</b> to the instance metadata that is <b>valid for 60 seconds</b>. Access is controlled by <b>IAM policies</b>. Works on Amazon Linux and Ubuntu. The security group must allow port 22.</li>
<li><b>SSH client</b>: <code>chmod 400 key.pem</code> (otherwise you get "UNPROTECTED PRIVATE KEY FILE"), then <code>ssh -i key.pem ec2-user@&lt;public-ip&gt;</code>. Default users: Amazon Linux = <b>ec2-user</b>, Ubuntu = <b>ubuntu</b>.</li>
<li><b>PuTTY (optional, Windows)</b>: convert <code>.pem</code> to <code>.ppk</code> with <b>PuTTYgen</b>, then use it under <i>Connection → SSH → Auth</i>.</li>
<li><b>Windows instances</b>: RDP on port 3389. Use the key pair to decrypt the Administrator password.</li>
<li><b>Session Manager</b> (Systems Manager): shell access with no open inbound ports and no keys.</li>
</ul>`],
    ["lab", "EC2 lab: launching an instance step by step", `
<ol>
<li><b>Name and tags</b> (e.g. Name = Web Server).</li>
<li><b>AMI</b> (e.g. Amazon Linux).</li>
<li><b>Instance type</b> (e.g. t3.micro).</li>
<li><b>Key pair</b> (create or choose one).</li>
<li><b>Network settings</b>: VPC, subnet, auto-assign public IP, <b>security group</b> (allow SSH 22 from My IP, HTTP 80 from anywhere for a web server).</li>
<li><b>Configure storage</b>: root EBS size and type (gp3), plus extra volumes.</li>
<li><b>Advanced details</b>: IAM instance profile, termination protection, <b>user data</b>.</li>
<li><b>Launch</b>. Wait for <i>Running</i> and <i>2/2 status checks passed</i>, then browse to the public IPv4 address.</li>
</ol>
<p class="tip">Can't connect? Check (1) the security group inbound rule (22/80), (2) that the instance has a public IP in a public subnet, (3) the right key and user name, (4) that the instance is running.</p>`]
  ],
  qs: [
    ["compute", "What does Amazon EC2 provide?", ["Managed relational databases", "Resizable virtual servers (instances) in the cloud", "Object storage", "A content delivery network"], 1, "EC2 provides resizable compute capacity: virtual servers you control."],
    ["compute", "Which is a key benefit of EC2 compared with buying physical servers?", ["You never need to patch anything", "Launch servers in minutes, resize them, and pay only while they run", "Unlimited free usage", "Servers can never fail"], 1, "EC2 removes procurement delays and up-front cost. You stay responsible for the guest OS."],
    ["ami", "What does an Amazon Machine Image (AMI) provide?", ["The hardware configuration of an instance", "A template containing the OS and software needed to launch an instance", "A firewall for the instance", "A backup of the instance's RAM"], 1, "An AMI includes a root volume template (OS, app server, apps), launch permissions and a block device mapping."],
    ["ami", "You created a custom AMI in Mumbai and want to launch it in Frankfurt. What must you do?", ["Nothing, AMIs are global", "Copy the AMI to the Frankfurt Region", "Take an S3 snapshot", "Change the instance type"], 1, "AMIs are Regional resources. Copy the AMI to the target Region before launching there."],
    ["ami", "Where can you find pre-built AMIs from software vendors, sometimes with licensing included?", ["AWS Marketplace", "Console Home", "AWS CloudShell", "Amazon Route 53"], 0, "AWS Marketplace offers vendor AMIs. Quick Start AMIs come from AWS, and Community AMIs come from other users."],
    ["itype", "In the instance type 't3.micro', what does '3' represent?", ["Number of vCPUs", "Instance generation", "Size", "Availability Zone"], 1, "t = instance family, 3 = generation, micro = size within the family."],
    ["itype", "What does the 'd' in 'm5d.large' indicate?", ["Dedicated tenancy", "The instance includes local NVMe instance-store storage", "Double memory", "A deprecated type"], 1, "The 'd' attribute means local NVMe SSD instance-store volumes are attached."],
    ["itype", "How do you change the instance type of a running EBS-backed instance?", ["Edit it while it runs", "Stop the instance, change the type, then start it", "Terminate it and create a new AMI", "Contact AWS Support"], 1, "You must stop an EBS-backed instance before changing its type."],
    ["key", "Which statement about EC2 key pairs is TRUE?", ["AWS stores the private key so you can download it again later", "AWS stores the public key; you are responsible for keeping the private key", "Key pairs are used to sign in to the AWS console", "Key pairs replace security groups"], 1, "AWS places the public key on the instance. You download the private key once, and AWS can't recover it if you lose it."],
    ["key", "For a Windows EC2 instance, what is the key pair used for?", ["Opening port 3389", "Decrypting the Administrator password for RDP", "Encrypting the EBS volume", "Signing API calls"], 1, "On Windows, the private key decrypts the initial Administrator password. Then you connect with RDP."],
    ["ud", "What is EC2 user data typically used for?", ["Storing database records", "Running a bootstrap script at first launch, e.g. installing a web server", "Defining IAM policies", "Encrypting EBS volumes"], 1, "User data scripts run as root when the instance first boots, which automates configuration."],
    ["ud", "By default, when does an EC2 user data script run?", ["Every time you SSH in", "Only on the first boot of the instance, as root", "Every hour", "Only when the instance is terminated"], 1, "By default, user data runs once at first launch with root privileges."],
    ["ud", "From inside an instance, which address returns instance metadata such as the instance ID?", ["10.0.0.1", "127.0.0.1", "169.254.169.254", "192.168.1.1"], 2, "The Instance Metadata Service is reachable at the link-local address 169.254.169.254."],
    ["ud", "An application on EC2 needs to read from Amazon S3. What is the MOST secure way to give it permissions?", ["Store access keys in a file on the instance", "Attach an IAM role (instance profile) to the instance", "Open port 443 in the security group", "Use the root user's keys"], 1, "An IAM role supplies temporary, automatically rotated credentials through instance metadata. Never hard-code keys."],
    ["sg", "Which statement about security groups is CORRECT?", ["They are stateless and need explicit return rules", "They are stateful and support allow rules only", "They support both allow and deny rules", "They apply to the whole Region"], 1, "Security groups are stateful (return traffic is allowed automatically), and you can specify only allow rules."],
    ["sg", "By default, a newly created custom security group:", ["Allows all inbound and all outbound traffic", "Denies all inbound traffic and allows all outbound traffic", "Denies all traffic in both directions", "Allows only SSH inbound"], 1, "New security groups have no inbound rules (all inbound denied) and an outbound rule that allows all traffic."],
    ["sg", "You must allow SSH access to a Linux instance only from your office IP. Which inbound rule is correct?", ["TCP 3389 from 0.0.0.0/0", "TCP 22 from your office IP /32", "TCP 80 from your office IP /32", "All traffic from 0.0.0.0/0"], 1, "SSH uses TCP port 22, and limiting the source to a single /32 IP follows least privilege. 3389 is RDP."],
    ["sg", "A public web server must accept HTTP and HTTPS from anyone. Which inbound rules are needed?", ["TCP 22 and 3389 from 0.0.0.0/0", "TCP 80 and 443 from 0.0.0.0/0", "UDP 53 from 0.0.0.0/0", "No rules, it's open by default"], 1, "HTTP is port 80 and HTTPS is port 443. 0.0.0.0/0 means any IPv4 source."],
    ["sg", "Can you change the security group rules of a running instance?", ["No, you must stop the instance first", "Yes, and the changes take effect immediately", "Only after a reboot", "Only through AWS Support"], 1, "Security group rule changes apply immediately to every associated instance, running or stopped."],
    ["life", "A stopped EC2 instance with an attached EBS root volume is charged for:", ["Compute (instance hours) only", "EBS storage only", "Both compute and storage", "Nothing"], 1, "You aren't billed for instance usage while it's stopped, but EBS volumes are still charged."],
    ["life", "With default settings, what happens to the root EBS volume when you terminate an instance?", ["It is kept and detached", "It is deleted (DeleteOnTermination = true)", "It becomes a snapshot automatically", "It moves to S3 Glacier"], 1, "By default the root volume's DeleteOnTermination flag is true, so it's deleted when the instance terminates."],
    ["life", "After you stop and start an instance that has no Elastic IP, what changes?", ["Its instance ID", "Its public IPv4 address", "Its AMI", "Its key pair"], 1, "The public IPv4 address is released on stop, and a new one is assigned on start. Use an Elastic IP for a static public address."],
    ["life", "Which setting prevents an instance from being accidentally terminated from the console, CLI or API?", ["Hibernation", "Termination protection", "Detailed monitoring", "Placement groups"], 1, "Turn on termination protection (DisableApiTermination) to block accidental terminations."],
    ["life", "What does hibernating an EC2 instance do?", ["Deletes the instance", "Saves the RAM contents to the EBS root volume so the instance resumes quickly", "Moves the instance to another Region", "Converts it to a Spot Instance"], 1, "Hibernation writes RAM to the encrypted EBS root volume. On start, RAM is restored and processes resume."],
    ["life", "How is a reboot different from a stop and start?", ["A reboot deletes EBS data", "A reboot keeps the instance on the same host with the same public IP; a stop/start may move hosts and change the public IP", "There is no difference", "A reboot changes the instance type"], 1, "Rebooting is like restarting a PC. Stop/start releases the host, the public IP and instance-store data."],
    ["connect", "How does EC2 Instance Connect provide SSH access?", ["It permanently copies your .pem file to the instance", "It pushes a one-time SSH public key, valid for 60 seconds, with access controlled by IAM", "It opens RDP on port 3389", "It requires PuTTY"], 1, "Instance Connect uses short-lived keys and IAM policies. The security group must still allow inbound port 22."],
    ["connect", "To connect to a Linux instance with PuTTY on Windows, you must first:", ["Convert the .pem private key to .ppk using PuTTYgen", "Open port 3389", "Install the AWS CLI", "Attach an Elastic IP"], 0, "PuTTY doesn't natively support .pem. PuTTYgen converts it to .ppk."],
    ["connect", "SSH fails with 'WARNING: UNPROTECTED PRIVATE KEY FILE'. What fixes it?", ["Delete the key pair", "Run chmod 400 key.pem to restrict the key file's permissions", "Open port 80", "Reboot the instance"], 1, "SSH refuses private keys that other users can read. chmod 400 makes the file readable only by you."],
    ["connect", "What is the default SSH user name for an Amazon Linux instance?", ["root", "admin", "ec2-user", "ubuntu"], 2, "Amazon Linux uses ec2-user, and Ubuntu uses ubuntu."],
    ["lab", "A web server instance is running with a public IP, but the browser can't reach it. What is the MOST likely cause?", ["The AMI is wrong", "The security group has no inbound rule allowing HTTP (port 80)", "The instance type is too small", "User data was too short"], 1, "Security groups deny all inbound traffic by default, so you must add an HTTP (80) rule for web traffic."],
    ["lab", "Which order matches the EC2 launch wizard?", ["Instance type → AMI → storage → key pair", "Name → AMI → instance type → key pair → network/security group → storage → advanced (user data) → launch", "Security group → launch → AMI", "Storage → AMI → Region"], 1, "The launch wizard flows: name, AMI, instance type, key pair, network settings, storage, advanced details, launch."],
  ]
});
