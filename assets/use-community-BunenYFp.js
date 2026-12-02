import{d as k}from"./useQuery-D-9-DXqk.js";import{B}from"./QueryClientProvider-A3ZzeCAs.js";import{u as Z}from"./useMutation-DZlX5DsC.js";import{u as P}from"./auth-session-context-A_qXKshP.js";import{c as g,a as z}from"./demo-mode-MsyWBw02.js";import{t as j}from"./analytics-CNCO8z5r.js";import{A as M}from"./app-config-oRnA0jpM.js";import{g as W}from"./browser-auth-client-DMSobb3l.js";import{l as R}from"./log-CfZ7CY4k.js";import{o as d,a as v,s,_ as x,b as m,n as A,r as X,u as ee}from"./schemas-p6vq2-VC.js";function S(e){return v(ee()).catch([]).transform(t=>t.flatMap(a=>{const o=e.safeParse(a);return o.success?[o.data]:[]}))}const h=s().nullish().catch(null),te=["students","mentors","everyone"],E=x(te).catch("students"),$=d({id:s(),title:s(),summary:h,coverUrl:h,logoUrl:h,readMinutes:A().int().positive().nullish().catch(null),source:x(["p3","partner"]).catch("p3"),partnerName:h,publishedAt:s(),byline:h,originalPublishedAt:h,yourOrganization:m().catch(!1),pinned:m().catch(!1),audience:E}),ae=d({id:s(),title:s(),summary:h,coverUrl:h,logoUrl:h,startsAt:s(),endsAt:h,location:h,host:s().catch("P3"),url:h,yourOrganization:m().catch(!1),pinned:m().catch(!1),audience:E}),oe=d({id:s(),title:s(),summary:h,logoUrl:h,coverUrl:h,partnerName:s(),url:h,yourOrganization:m().catch(!1),pinned:m().catch(!1),audience:E}),ne=d({reads:S($),events:S(ae),spotlights:S(oe),newThisWeek:A().int().nonnegative().catch(0)}),V=$.extend({body:s().catch(""),url:h}),se=d({reads:v(V)}),re=d({id:s(),question:s(),source:x(["student","p3"]).catch("student"),answered:m().catch(!1),createdAt:s(),votes:A().int().nonnegative().catch(0),voted:m().catch(!1),pinned:m().catch(!1)}),ie=d({available:m().catch(!1),items:S(re)}),he=d({questionId:s(),count:A().int().nonnegative(),voted:m()}),le=d({error:d({code:s(),message:s()})});class u extends Error{constructor(t,a,o){super(o),this.status=t,this.code=a,this.name="CommunityError"}}function de(e){return e instanceof u?e.code==="PROFILE_UNAVAILABLE"||e.code==="NETWORK"||e.status>=500:!1}function ce(){return!!M.pathwaysUrl}async function w({method:e,path:t,body:a,schema:o}){var O;const r=M.pathwaysUrl;if(!r)throw new u(0,"DISABLED","Community is not set up here.");const n=W();await n.ensureFreshTokens();const c=(O=n.getTokens())==null?void 0:O.idToken;if(!c)throw new u(401,"NO_TOKEN","Sign in to see Community.");let p;try{p=await fetch(`${r}/v1/community${t}`,{method:e,headers:{Authorization:c,...a===void 0?{}:{"Content-Type":"application/json"}},body:a===void 0?void 0:JSON.stringify(a)})}catch(b){throw R.warn("community request failed",{method:e,path:t},b),new u(0,"NETWORK","We could not reach Community.")}const l=await p.json().catch(()=>null);if(!p.ok){const b=le.safeParse(l);throw b.success?new u(p.status,b.data.error.code,b.data.error.message):new u(p.status,"BAD_RESPONSE","Something went wrong.")}const y=o.safeParse(l);if(!y.success)throw R.warn("community answer did not parse",{method:e,path:t},y.error),new u(p.status,"BAD_RESPONSE","Something went wrong.");return y.data}async function ue(){const e=M.pathwaysUrl;if(!e)throw new u(0,"DISABLED","Community is not set up here.");let t;try{t=await fetch(`${e}/v1/community/demo-reads`)}catch(o){throw R.warn("demo reads request failed",{},o),new u(0,"NETWORK","We could not reach Community.")}const a=se.safeParse(await t.json().catch(()=>null));if(!t.ok||!a.success)throw new u(t.status,"BAD_RESPONSE","Something went wrong.");return a.data.reads}function me(){return w({method:"GET",path:"",schema:ne})}function ge(e){return w({method:"GET",path:`/reads/${encodeURIComponent(e)}`,schema:V})}function pe(e){return w({method:"GET",path:`/questions?sort=${e}&limit=25`,schema:ie})}const fe=d({counts:X(s(),A().int().nonnegative()).catch({}),mine:v(s()).catch([])});function we(e){const t=e.slice(0,50).map(encodeURIComponent).join(",");return w({method:"GET",path:`/votes?ids=${t}`,schema:fe})}const ye=d({ids:v(s()).catch([]),pinned:v(s()).catch([])});function be(){return w({method:"GET",path:"/hidden",schema:ye})}const ve=/^ci_[0-9a-f]{16}$/,ke=300;function q(e,t){return Number.isFinite(e)?Math.min(t,Math.max(0,Math.round(e))):0}function L(e,{leaving:t=!1}={}){const a=M.pathwaysUrl;if(!a||g()||!ve.test(e.itemId))return;const o=e.action==="progress"?{itemId:e.itemId,action:"progress",depth:q(e.depth,100),seconds:q(e.seconds,ke)}:{itemId:e.itemId,action:e.action};Ae(`${a}/v1/community/engagement`,o,t).catch(()=>{})}async function Ae(e,t,a){var n;const o=W();a||await o.ensureFreshTokens();const r=(n=o.getTokens())==null?void 0:n.idToken;r&&await fetch(e,{method:"POST",headers:{Authorization:r,"Content-Type":"application/json"},body:JSON.stringify(t),keepalive:!0})}function Te({questionId:e,up:t}){return w({method:"POST",path:"/votes",body:{questionId:e,up:t},schema:he})}const Se=["for_you_lead","for_you_more","reads_tab","reader_more","link"],Ie=d({surface:x(Se)});function Qe(e){return{surface:e}}function _e(e){const t=Ie.safeParse(e);return t.success?t.data.surface:"link"}function Ce(e){return e.startsWith("pq_")?"p3":"student"}const je=["theconversation.com","www.theconversation.com"];function Ke(e){var o;if(!e)return null;let t;try{t=new URL(e)}catch{return null}if(!je.includes(t.hostname))return null;const a=(o=/-(\d+)\/?$/.exec(t.pathname))==null?void 0:o[1];return a?`https://counter.theconversation.com/content/${a}/count.gif?distributor=republish-lightbox-basic`:null}function Ge(e){j("CommunityEventOpened",{EventID:e.id,Host:e.host}),L({itemId:e.id,action:"link"})}function Ye(e){j("PartnerSpotlightOpened",{SpotlightID:e.id,Partner:e.partnerName}),L({itemId:e.id,action:"link"})}function Ze(e){j("CommunityViewAllTapped",{Section:e})}const J=[{id:"demo-read-spending-person-time-friends",title:"Spending in-person time with friends is the biggest predictor of whether college students flourish",summary:"A study of nearly 80,000 college students found that time with friends in person mattered more for well-being than sleep, exercise or avoiding alcohol.",cover:"spending-person-time-friends",readMinutes:4,source:"partner",partnerName:"The Conversation",byline:"Roxanne Prichard, Professor of Psychology, University of St. Thomas",originalPublishedAt:"2026-10-26T17:00:00.000Z",audience:"everyone",pinned:!1,url:"https://theconversation.com/spending-in-person-time-with-friends-is-the-biggest-predictor-of-whether-college-students-flourish-293908",body:`Exercise, avoiding alcohol or even getting enough sleep aren’t the factors most connected to college students’ well-being.

Spending face-to-face time with friends and other people is the strongest predictor of their mental health, according to a [2026 study](https://doi.org/10.1080/07448481.2026.2721429) of nearly 80,000 students that I conducted with the help of my students.

This finding matters because young people are spending [less time together in person](https://doi.org/10.1177/0265407519836170) and more time communicating through screens.

Between 2010 and 2022, the percentage of U.S. high school seniors who reported seeing friends face-to-face almost every day [declined from 44% to 32%](https://thehill.com/blogs/blog-briefing-room/4037619-teens-are-spending-less-time-than-ever-with-friends/).

Against this backdrop, mental health challenges among young people have become an increasing [public health concern](https://doi.org/10.3389/fpsyt.2024.1517533).

Suicide remains the [second-leading cause of death](https://afsp.org/suicide-statistics/) among Americans ages 15 to 34.

But mental health is about more than the absence of mental illness. My student researchers [and I wanted](https://cas.stthomas.edu/departments/faculty/roxanne-prichard/) to ask a somewhat different question: What helps young people flourish?

To answer that question, we created a broad measure of well-being that captured more than the lack of mental health problems, such as psychological distress. It also included positive aspects of life, such as having supportive relationships, hobbies and a sense of meaning and purpose.

## A range of measures to determine well-being

Our [research team](https://scholar.google.com/citations?hl=en&user=YFciXrYAAAAJ&view_op=list_works&sortby=pubdate&inst=2827903154962173952) analyzed responses from 79,246 college students across the United States and Canada.

We examined 51 aspects of students’ lives, including their substance use, the discrimination they encountered, their financial stress, any sleep problems and different relationship challenges.

We also examined how students spent their free time, whether that meant exercising, studying, socializing, meditating, playing video games or scrolling on social media.

We used statistical methods that allowed us to compare dozens of potential influences on student well-being simultaneously, helping us identify which factors were most strongly associated with flourishing.

Among the dozens of factors we examined, six stood out as the most important and influential.

## Time spent with others pays off

The strongest factor connected to student flourishing was remarkably ordinary: spending time with other people. Students who spent more hours socializing with friends, attending student organizations and participating in cultural events tended to report feeling an overall sense of well-being.

The second most important factor surprised us. Students who spent more time on obligations, including paid work and unpaid family responsibilities, also tended to report a greater sense of well-being.

Our results raise an intriguing possibility: Well-being may come not only from leisure and self-care but also from contributing to something larger than oneself.

While problematic substance use, passive screen time and sleep problems tended to compromise well-being, these factors weren’t the biggest detriment. It was difficulty navigating interpersonal relationships, including problems with friends, romantic partners and roommates.

Making friends, maintaining healthy relationships and working through conflicts requires practice, and some of that practice time now competes with [communication mediated by screens](https://www.norc.org/content/dam/norc-org/pdf2023/snap-inc-norc-report_08012024.pdf).

Notably, the contributors to student flourishing were similar among students diagnosed with anxiety or depression and those without these diagnoses. That suggests these everyday experiences may matter across a broad spectrum of mental health.

## Helping students thrive

Supporting students’ mental and emotional health is not simply a matter of reducing screen time. It also means making it easier for young people to spend time together in person, whether through clubs, recreation programs, community events or other welcoming spaces.

Counseling and educational programs can likewise help students build friendships, communicate effectively and navigate conflict in healthy ways.

None of this means mental illness can be solved by telling a struggling young person to put down their phone, join a club or get more sleep. Mental health conditions are complex, and people experiencing them need access to effective professional care.

But our findings suggest that helping young people thrive requires more than treating symptoms. It also requires cultivating supportive relationships, healthy sleep and meaningful engagement in work, school and family life.

This article is republished from The Conversation under a Creative Commons license. Read the original article: https://theconversation.com/spending-in-person-time-with-friends-is-the-biggest-predictor-of-whether-college-students-flourish-293908`},{id:"demo-read-rugs-pulled-out-costs",title:"‘The rug’s pulled out’: Costs triple for some student borrowers forced to switch loan programs",summary:"The SAVE repayment plan is ending, moving millions of borrowers into costlier plans with 90 days to choose a new one. For some, monthly bills are tripling.",cover:"rugs-pulled-out-costs",readMinutes:10,source:"partner",partnerName:"The Hechinger Report",byline:"Steven Yoder",originalPublishedAt:"2026-12-01T18:00:00.000Z",audience:"everyone",pinned:!1,url:"https://hechingerreport.org/costs-triple-for-some-student-borrowers-forced-to-switch-loan-programs/",body:`This [story](https://hechingerreport.org/costs-triple-for-some-student-borrowers-forced-to-switch-loan-programs/) was produced by [The Hechinger Report](https://hechingerreport.org/), a nonprofit, nonpartisan news outlet focused on education.

Cindy Scott, who just turned 70, expected to coast through retirement. Social Security, a small pension and IRA distributions bring in about $5,000 a month after taxes.

But costs are squeezing her. Her mortgage payment on her home in western Oregon has climbed to $2,150. A loan for a new roof tacked on $400 a month. Her homeowners association fee adds another $150, and food prices are rising.

In September, Scott shouldered one more monthly cost: a $361 student loan payment. The bill came due after the Trump administration settled a state lawsuit last December, a deal that doomed the Saving on a Valuable Education plan, or SAVE. Court orders blocking SAVE had kept borrowers like her in forbearance, pausing her payments.

With the new student loan payment, Scott has about $350 left over each month, by her tally, before pet care, repairs and medical costs. After that first payment, Scott had about $800 left in the bank. An unexpected $400 city water bill then chopped that in half.

She now eats once a day, trying to stretch her food budget. “I used to be able to get a box of macaroni for like 99 cents,” she said. “Now it’s $2.19. I really thought SAVE would continue. I really did.” In all, she owes about $35,000 in student loans.

The end of SAVE is forcing millions of borrowers into costlier repayment plans, and each borrower’s 90-day window to choose a new one is closing. Borrowers who miss their deadline will be moved into a standard plan that for most means a higher bill, the U.S. Department of Education says. SAVE was designed to help low- and middle-income earners, but the new terms are hurting even upper-middle-income professionals.

Some borrowers resent what they see as a broken promise: They built their finances around a repayment plan, only to watch it be killed.

Student loan advocates warn that the change could unleash a wave of defaults and delinquencies on top of the one already building, eroding the economic mobility that colleges promise.

“I feel for borrowers because it’s been really confusing. And I think it’s not really fair to be changing the rules all the time,” said Sarah Reber, a senior fellow at the Brookings Institution. “I worry in general about the undermining of trust in the whole system.”

Income-driven repayment plans like SAVE tie monthly payments to earnings. SAVE was the most generous of these, setting payments at 10 percent of income above 225 percent of the poverty line and cutting that to 5 percent on undergraduate loans starting in July 2024, before courts intervened. The plan wiped out remaining balances after as few as 10 years, depending on the original amount borrowed. Many low-income borrowers owed $0 a month.

How generous repayment conditions should be is a partisan fight. Democrats generally favor easier terms, arguing they keep borrowers current and out of default. Republicans generally favor stricter ones, saying they protect taxpayers.

**Related: Interested in more news about colleges and universities? Subscribe to our free biweekly** [higher education newsletter](https://hechingerreport.org/highereducation/).

For example, the Biden administration blamed rising defaults on unaffordable payments and said SAVE would help low- and middle-income borrowers stay current. Those most likely to benefit were low-income borrowers, those with less than a bachelor’s degree, borrowers 65 or older and Black borrowers, according to a November 2023 [analysis](https://www.philadelphiafed.org/consumer-finance/education-finance/back-in-the-loan-game-what-can-we-expect-from-the-student-loan-payment-resumption) by the Federal Reserve Bank of Philadelphia. SAVE’s short 10-year forgiveness window was meant to help borrowers with small balances at relatively low cost to taxpayers, according to an August Brookings Institution [paper](https://www.brookings.edu/articles/income-driven-repayment-for-federal-student-loans-from-icr-to-rap/).

But in June 2024, Republican-led states persuaded federal courts to block parts of SAVE. They argued that its terms amounted to loan forgiveness that the 1965 law creating federally insured student loans didn’t authorize. In December 2025, the Trump administration settled with one of the suing states, agreeing to kill the plan. In March, a federal court threw out the rule that created SAVE.

That month, the administration said that starting in July, SAVE’s 7.5 million borrowers would have 90 days to choose a new plan. Notices started going out July 1, with a new group of borrowers notified about every two weeks.

The alternatives offer stingier terms. Scott chose Income-Based Repayment, or IBR, which claims 10 or 15 percent of income above 150 percent of the poverty line, depending on when the borrower took out the loans. Under SAVE, Scott calculates that her monthly payments would have been roughly a third lower, or about $250.

Congress created another option, the Repayment Assistance Plan, or RAP, in the “big, beautiful bill,” which became law in July 2025. That plan charges 1 to 10 percent of the borrower’s adjusted gross income, depending on earnings, and stretches the wait for forgiveness to 30 years. Payments bottom out at $10 a month for borrowers with adjusted gross income of $10,000 or less.

In four scenarios modeled by the advocacy group Protect Borrowers, typical borrowers would pay about $1,500 to $4,800 more a year under RAP than they would have paid under SAVE. No formal analysis of IBR appears to exist, but its higher rates and smaller income shield mean most borrowers [will pay more](https://finance.yahoo.com/news/millions-student-loan-borrowers-soon-205055709.html) than they would have under SAVE.

**Related:** [Five big changes coming to higher education July 1](https://hechingerreport.org/five-big-changes-coming-to-higher-education-july-1/)

Jennifer Billock, 43, is one of them. She borrowed $95,000 to earn bachelor’s and master’s degrees in journalism, finishing the master’s in 2011. Her parents couldn’t help with college after her mother was laid off and her father’s business struggled. “I was like, ‘If I want to go to school, I need to get loans. That’s just the way it is,’” she said.

She lives in Chicago and works as a freelance editor, writer and designer. She also has a second job as a professional “cheese fortune teller,” the world’s only one, she said. She reads the surfaces of cheese the way others read tea leaves for private clients and at events and workshops. “It’s really fun,” she said.

The journalism work is going fine, but the cheese business has soured. Two years ago, she earned about $87,000 from both jobs. Last year, that plunged to about $53,000.

Yet with SAVE gone, her payment jumped from $123 to $600 a month, despite her lower income, she said. Her private student loans add about $300, bringing her total to about $900 a month.

She and her husband would like to have a child, but she said the loans put that out of reach. With just a few hundred dollars in her bank account, she’s weighing part-time work on top of her two jobs.

“I know I took out loans. I know that. And I’m more than happy to pay them back,” she said. “I just need it to be reasonable.”

SAVE’s demise could push even higher the number of borrowers in default, defined as having made no loan payments for at least nine months. Borrowers who default can have up to 15 percent of their paychecks garnished and their tax refunds seized, and the loan’s status is reported to credit bureaus.

Defaults jumped from 7.7 million in December 2025 to 9.3 million in June 2026, according to data from the U.S. Department of Education. The Century Foundation projected earlier this year that defaults would reach 8.8 million, the highest on record. Millions more are at risk: Another 3.5 million are more than 30 days delinquent, according to the U.S. Department of Education. A series of payment pauses, restarts and lawsuits during the COVID-19 pandemic may have confused borrowers, according to a December 2025 JPMorgan Chase [report](https://www.jpmorganchase.com/institute/all-topics/household-financial-health/overdue-student-loans-and-wage-garnishment).

Some studies indicate that strained household budgets are a primary factor. A May 2026 Federal Reserve Bank of New York [report](https://libertystreeteconomics.newyorkfed.org/2026/05/federal-student-loan-defaults-return-after-pandemic-pause/) found that newly defaulted student loan borrowers tend to be behind on other debts, almost 60 percent on credit cards and 40 percent on auto loans.

**Related:** [Colleges are scrambling to figure out new student loan rules. Students are paying the price ](https://hechingerreport.org/new-student-loan-changes/)

Some higher earners with large balances are struggling too.

Betsy Mayotte, president of The Institute of Student Loan Advisors, a nonprofit that offers free counseling, said many borrowers the group helps say their finances look good on paper but are stretched thin by living in an expensive area, paying for several children in daycare and more. About 44 percent of those who answered a follow-up survey after getting counseling said they earn more than $80,000 a year.

Some borrowers interviewed for this story fit that profile. Several used graduate school loans to launch high-paying careers, such as data architects, pharmacists and physician assistants.

Clare Smith, a 37-year-old physician assistant in Nevada who’s calculated that her monthly payment will at least double after SAVE, said she and her husband wouldn’t have bought their townhome in 2024 without the program. “It felt so fair and it felt so freeing because I was like, ‘Oh, I can buy a home, I can have a family,’” she said. Now “it’s like the rug’s pulled out.”

Borrowers had no reason to doubt that SAVE would last, said Mayotte, who’s researched as far back as the 1960s and found no precedent for a federal repayment plan being taken away. “Never. Not even a whisper of it,” she said.

Undersecretary of Education Nicholas Kent pins the blame on the Biden administration. “I am sorry that the previous administration created an unlawful repayment plan that was struck down by the federal courts,” he said in an interview with The Hechinger Report. Kent said RAP “has staying power” because Congress wrote it into law, unlike SAVE, which the Biden administration created through regulation.

A [plan](https://delauro.house.gov/media-center/press-releases/delauro-casar-vindman-introduce-soar-act) congressional Democrats proposed that would be more generous than SAVE hasn’t advanced. Some advocates [hope](https://www.forbes.com/sites/adamminsky/2026/11/12/momentum-builds-to-pause-student-loans-after-democrats-sweep-elections/) loan reform that favors borrowers gains momentum when Democrats control Congress starting in January.

A federal lawsuit filed in March and amended in June argues that the Department of Education should have returned SAVE borrowers to Revised Pay As You Earn, or REPAYE, the plan that SAVE replaced. REPAYE capped payments at 10 percent of income above 150 percent of the poverty line and forgave balances after 20 or 25 years. The plaintiffs say the department scrapped REPAYE without the rulemaking the law requires. The case is ongoing.

Kent said the department gave SAVE borrowers ample notice. It began telling them last year that the plan was going away, and borrowers also got letters and emails this spring, he said.

The 90-day window for the first group of borrowers closed Sept. 29, and servicers are now sending a final 30-day notice to those who haven’t switched. Borrowers who still don’t act will be moved to the standard repayment plan, which for most will mean a higher bill, Kent said. More than 2.2 million borrowers have exited SAVE and selected a new repayment plan, according to department spokesperson Ellen Keast.

David Dillon, 40, a workforce-development professional in Brooklyn and SAVE borrower, got his notice Oct. 6 but hadn’t yet switched as of early November. What frustrates him most is that repayment rules keep shifting from one administration to the next.

“I don’t expect the government to give me a sweetheart deal,” he said in a text. “I just want some confidence that the terms I’m planning my financial life around won’t be rewritten again tomorrow.”

Contact editor Meredith Kolodner at kolodner@hechingereport.org or on Signal: merkolodner.04

This story about the SAVE plan was produced by [The Hechinger Report](https://hechingerreport.org/special-reports/higher-education/), a nonprofit, independent news organization focused on inequality and innovation in education. Sign up for our [higher education newsletter](https://hechingerreport.org/highereducation/).

Original story: https://hechingerreport.org/costs-triple-for-some-student-borrowers-forced-to-switch-loan-programs/`},{id:"demo-read-three-studies-row-show",title:"Three studies in a row show teeny-tiny or zero academic gains from school cellphone bans",summary:"A new Harvard study is the third in a row to find almost no academic gain from school phone bans: about one to two weeks of extra learning a year.",cover:"three-studies-row-show",readMinutes:7,source:"partner",partnerName:"The Hechinger Report",byline:"Jill Barshay",originalPublishedAt:"2026-11-23T18:00:00.000Z",audience:"students",pinned:!1,url:"https://hechingerreport.org/proof-points-3-cellphone-ban-studies/",body:`This [story](https://hechingerreport.org/proof-points-3-cellphone-ban-studies/) was produced by [The Hechinger Report](https://hechingerreport.org/), a nonprofit, nonpartisan news outlet focused on education.

Since 2023, cellphone use during the school day has been banned or restricted in at least [40 states](https://www.edweek.org/technology/which-states-ban-or-restrict-cellphones-in-schools/2024/06) and the District of Columbia, in the hope that reducing digital distractions would help students focus on their lessons.

So how’s it working?

Last week researchers at Harvard University released the third major [study of cellphone limits](https://cepr.harvard.edu/resource/phone-free-schools-report) in U.S. schools and, like the two before it, it found remarkably little academic benefit. [Media reports](https://www.npr.org/2026/11/17/nx-s1-6035684/school-cellphone-ban-learning-loss-yondr-research) trumpeted the study’s findings of [gains in student achievement](https://www.wsj.com/us-news/education/school-cellphone-bans-boost-students-learning-study-suggests-7de6d809) as evidence of real [progress](https://www.nytimes.com/2026/11/17/upshot/school-phone-bans-study-scores.html). But read the fine print: Students’ combined math and reading scores, as measured by MAP tests, rose by only an extra 0.0087 of a standard deviation.

Readers, I try to avoid talking about abstract statistical units, but in this case, they’re important because they show just how teeny-tiny the academic gains were. The estimated improvement is less than one-hundredth of a standard deviation, a very small shift in student performance. In graduate school, I was taught that even an improvement of one-tenth of a standard deviation — more than 10 times the size of this effect — is quite small.

But the Harvard researchers translated that 0.0087 improvement into one to two weeks of additional learning a year. They characterized the gains as “modest” and said they could add up over time and help students recover half of the learning losses that accumulated between 2013 and 2020, before student performance took a steeper nosedive during the pandemic.

The tiny gain was found after comparing student achievement in schools where students had to put their phones in locked pouches with performance in similar schools that didn’t impose such strict bans.

In my interview with Tom Kane, a Harvard economist and lead author of the report, he made the case that even tiny improvements matter. He called the pouches, which cost only about $25, a better “bang for the buck” than tutoring programs that might raise math or reading skills by a lot more, but cost thousands of dollars per student.

An [earlier national study](https://tom-dee.github.io/files/w35132.pdf), released in April 2026, reached a less optimistic conclusion. Researchers from Stanford, Duke, the University of Pennsylvania and the University of Michigan found little to no academic improvement in schools that adopted cellphone pouches. Like the Harvard researchers, they compared schools that required students to lock their phones away with similar schools that didn’t. But unlike the Harvard team, they didn’t have individual student test scores and instead relied on average scores for each school.

### **Three major U.S. studies on academic performance after cellphone restrictions

The pouches did make a difference. Cellphone use declined more in schools that adopted them, and teachers reported that students were on their phones less during class. Suspensions initially increased as the new cellphone rules went into effect, but disciplinary incidents subsided after the first year.

The [first of the three studies](https://www.nber.org/papers/w34388), released in October 2025, also found a very small academic benefit, though not nearly as small as the Harvard study. It took place in one large Florida district, where schools with higher cellphone use before restrictions saw average test scores increase by 0.6 of a percentile point more than the scores of schools with lower prior cellphone use. That’s the equivalent of moving a student from the 50th to not quite the 51st percentile. To many, that boost would be hardly noticeable — a rounding error.

On the strength of this number, David Figlio, an economist at the University of Rochester and an author of the Florida study, declared that the bans were “helping kids” and that it was a rare case in public policy where the “data back up the hunches.”

**Critics argue about small numbers

Researchers disagree about that. And their Ivory Tower debate is now taking place in the thousandths of a standard deviation.

Tom Dee, a Stanford economist and an author of the earlier national study, pointed out that the Harvard team’s small positive findings vanished when they themselves crunched the numbers a different way. The Harvard paper reported an even smaller estimate, 0.0068 standard deviations, when researchers used their originally planned methodology. That result was not statistically significant, meaning the researchers could not rule out the possibility that the academic gains were actually zero.

Dee also noted that the Harvard researchers’ own test of whether their tiny gains were compounding did not pass statistical muster; they could not establish that the academic benefits were continuing to grow in the first couple years after a cellphone ban went into effect.

Brendan Bartanen, an associate professor of education and public policy at the University of Virginia, publicly [criticized](https://bsky.app/profile/brendanbartanen.bsky.social/post/3n2jmdtp5qs2e) his peers. “In any reasonable world, the effect sizes here are basically zero. This intervention did not move student achievement in any meaningful way (it could still be a good policy!),” Bartanen wrote on Bluesky.

“We need to stop doing this as researchers,” he wrote, referring to interpretations that go “beyond (often well beyond) what our results can actually support.” It’s a “pernicious problem,” he added, that most researchers have engaged in.

Other researchers piled on, too. “The effect size is not modest,” [wrote](https://lnkd.in/p/gcMZSFv4) Candice Odgers, a professor of psychology at the University of California, Irvine, on LinkedIn. “It is negligible by conventional standards and the reporting of this as a massive victory for phone bans on children’s educational outcomes is …well, strange.”

“I am just worried we will declare victory without actually getting a win for kids,” added Odgers.

In response to the criticism, the Harvard research team justified the need to adjust their methodology because of missing data. But they agreed that it will take more time to see if the annual improvements will indeed add up to substantial learning gains. They stood by their assertion that small gains for students still count.

“We do not think our interpretation goes beyond what our results can support,” the authors of the Harvard study wrote me by email.

Even Stanford’s Dee, whose study found essentially no academic benefits from cellphone bans, wants the bans to continue. He told me he still finds the hypothesis that cellphones are distracting and harm children’s attention spans “compelling.” He hopes that as schools get better at implementing bans, students might see larger benefits. As long as students can still chat through Google’s educational apps or can access TikTok and Instagram on personal laptops and tablets they bring to school, the classroom distractions remain.

**Researchers plead for social media data

Another possibility is that the academic harm from cellphones isn’t primarily driven by their use during the school day. It may be all the other hours students spend scrolling through videos, messaging and playing games that reduce their attention spans, undermine their motivation to read and cut into their sleep.

Both Dee of Stanford and Kane of Harvard called upon social media companies to share their data with researchers so they can better investigate whether cellphone use is harming academic achievement, and which activities and hours matter most.

“The social media platforms, they know how much time kids are spending on Snapchat or watching YouTube or TikTok during the day and the night,” Kane said. “We could answer these questions about in-school and out-of-school use if we had the data.”

For now, many researchers are urging schools to stick with the bans anyway. But there’s a difference between believing a policy is worth continuing to try and claiming that the evidence shows it works.

Contact staff writer [Jill Barshay](https://hechingerreport.org/author/jill-barshay/) at 212-678-3595, jillbarshay.35 on Signal, or barshay@hechingerreport.org.

This story about [school cellphone bans](https://hechingerreport.org/proof-points-3-cellphone-ban-studies/) was produced by [The Hechinger Report](https://hechingerreport.org/special-reports/higher-education/), a nonprofit, independent news organization that covers education. Sign up for [Proof Points](https://hechingerreport.org/proofpoints/) and other [Hechinger newsletters](https://hechingerreport.org/newsletters/).

Original story: https://hechingerreport.org/proof-points-3-cellphone-ban-studies/`},{id:"demo-read-making-short-term-training",title:"Making short-term training even shorter: Ultra-quick credentials",summary:"Montana is cutting two-year programs in half to train people for in-demand jobs. One student went from a seven-week welding course to a full-time job a month later.",cover:"making-short-term-training",readMinutes:10,source:"partner",partnerName:"The Hechinger Report",byline:"Wayne D’Orio",originalPublishedAt:"2026-12-02T18:00:00.000Z",audience:"students",pinned:!1,url:"https://hechingerreport.org/making-short-term-training-even-shorter-ultra-quick-credentials/",body:`This [story](https://hechingerreport.org/making-short-term-training-even-shorter-ultra-quick-credentials/) was produced by [The Hechinger Report](https://hechingerreport.org/), a nonprofit, nonpartisan news outlet focused on education.

GREAT FALLS, Mont. — Shayna McCann felt trapped. The 35-year-old former stay-at-home mom was newly divorced and working a low-paying job in health care when she learned about a seven-week welding program offered by Great Falls College.

Beyond a fascination with welding, she saw the class as an opportunity to vault herself into a new career, quickly. “It’s my turn,” she told herself as she cobbled together grants to pay for the $3,000 course.

So much about the class was a challenge. It ran four days a week from 5 to 9:30 p.m. She was already working nearly full time as a home health care aide, so her schedule meant getting off work at 4 p.m., driving 40 miles to Great Falls and setting up child care that switched between her parents, her ex-husband and friends. Some days she and her three kids, ages 4 to 10 at the time, wouldn’t get back home until 10:30 p.m. “It was a lot of juggling,” she admitted.

But once she started, she quickly realized, “Hell yeah, I can do this. This is my career path.”

Just a month after finishing her class and earning a certificate in structural welding, McCann got a full-time job as a welder’s helper with WMK & Co., a steel fabrication, erection and design company based in Great Falls. She’s now getting full benefits and making more than the $20 an hour she earned as a health aide.

McCann is one of 83 students in the first year of the [Montana Year-to-Career Initiative](https://www.mus.edu/year-to-career/index.html), an effort that aims to train students for in-demand jobs and get them into the workforce quickly.

“We take associate degree programs that already exist and chop them in half” to get students ready for entry-level jobs in fields that can become careers, said Minzi A. Thomas of the [Education Design Lab](https://educationdesignlab.org/). The lab, a nonprofit focused on workforce training, partnered with the state to create this program. The shortened college classes, ranging from nursing to construction trades to education, are noncredit but can become credit-bearing if students continue their education.

While the category of microcredentials has existed for the last 15 years, and job training programs much longer than that, Montana’s attempt is a big swing to fix a perennial problem: how to get a workforce ready to fill in-demand careers in a rural state, where great distances can lead to difficulty matching workers’ skills with in-demand jobs.

**Related: Interested in more news about colleges and universities? Subscribe to our free biweekly** [higher education newsletter](https://hechingerreport.org/highereducation/).

“It’s low stakes” because students get to “test the waters” by taking a short class to see if they like the type of work, said Quincie Jones, the executive director of career and technical education at Great Falls College. Most students don’t pay for class out of pocket, getting a grant or employer to cover the costs, she added. If a student wants to continue their education after one course, the college will turn their experience into college credits through its policy for prior learning.

Take, for instance, an associate degree in nursing. The Year-to-Career program breaks the path into segments. After one monthlong class, students can take a state certification test; if they pass, they can become a certified nursing assistant. In addition to learning information about the profession, students spend 45 hours learning various skills through simulations. The certification qualifies them for entry-level work in health care in Montana, with average pay ranging from $38,000 to $47,000 a year; they can stay in that job or build toward a better one by taking more courses.

“There’s a lot to like” about the program, said Mark D’Amico, a professor at the University of North Carolina at Charlotte’s Cato College of Education, who studies noncredit education programs. “Employers are weighing in on curriculum design, which is key, and students can build careers, not just get a job. Being able to move noncredit classes to degree-granting programs occurs now in higher education, but it’s not the norm.”

Kristina Berger, the director of the University of Montana’s two-year Bitterroot College, said the Year-to-Career program helps students who are working full-time, caring for family or commuting across the vast state.

To serve these students, flexibility is built into the college’s certified clinical medical assisting course, for example. Students can begin the course on a rolling basis because they complete the first section — learning clinical skills, patient communication and administrative content — at their own pace outside the classroom. Students then gather at Bitterroot for four in-person, six-hour skills days. They finish the course by working up to 20 hours in clinical rotations at a health care site and taking an exam for certification.

Rebecca Charlesworth, a 43-year-old single mother of four, took this path. She got her first medical certification at Bitterroot before the Year-to-Career program started, then worked at a research facility in Missoula. She took another course to become a clinical medical assistant and began working at Stillwater Hospice, also in Missoula. Now she is studying to become a licensed practical nurse.

**Related:** [Fearing AI, young workers retrain for hands-on jobs](https://hechingerreport.org/ai-fear-young-workers-hands-on-jobs/)

She makes $22 an hour now, but that salary will jump to $45 an hour if she finishes the LPN certification next year. She plans to work a year as an LPN and then begin a bridge program to become a registered nurse.

When Charlesworth started on this path, Berger wrote down every step she needed to complete, and Charlesworth has kept that sticky note in her wallet ever since. “Almost every step is checked off,” she said proudly.

Although she always wanted to be a nurse, she said the cost and the competitive acceptance rates for a four-year RN program made it seem unattainable. The part-time program allowed her to stack nursing credentials together while working, she said, and a variety of grants have helped cover about $8,500 of her $10,000 tuition so far. Advancing quickly in her career while working means her decision has paid off, she said.

“It had better be a career that will help fund your retirement,” she added. “I don’t have a ton of time.”

The Year-to-Career program is part of a trend to use short-term training to boost the job skills of rural residents and, ultimately, lead to a full-time job that offers a living wage. Last year, the Alliance for Research on Regional Colleges began a [Rural Talent Lab](https://www.regionalcolleges.org/project/rural-talent-development-and-attraction-lab) project that aims to create at least four career paths targeted to specific rural job needs. The five-state effort, which includes Montana, hopes to begin offering classes by next fall.

The Montana Year-to-Career program was created by the Education Design Lab and the Montana University System. The program combines a handful of grants from foundations and funds from the state’s Department of Public Health and Human Services.

A separate grant of $5.75 million from the U.S. Department of Labor funds a rapid broadband training program run through Highlands College, Flathead Valley Community College and Missoula College. In Montana, the demand for workers to fill broadband jobs is great.

**Related:** [Colleges struggle to make manufacturing training hot again](https://hechingerreport.org/colleges-struggle-to-make-manufacturing-training-hot-again/)

“We’re spurred by the desire to meet workforce needs while giving workers an opportunity for careers,” not just jobs, said Angela McLean, the executive director of workforce innovations for the Montana University System. She met with employers to find out what their needs are, how they write job descriptions and if they would be offering workers not just a living-wage salary, but also health care and retirement benefits. The colleges in the program use detailed industry input to create noncredit courses that will appeal to local people looking to add new skills.

The need for workers in some fields is higher in Montana than in other rural states, in part because it has the title of “grayest” state in the West, with more than one in five Montanans over the age of 65, according to the U.S. Census Bureau. The state’s unemployment rate of [3.1](https://www.bls.gov/eag/eag.mt.htm)% in October was one of the lowest in the nation; the national rate was 4.1%. Many of the openings are for jobs requiring specific skills.

The demand for health care workers in Great Falls, for example, is so acute that the college would offer not one but two nursing courses concurrently if it could find enough instructors, said Jones of Great Falls College.

It’s a similar story in welding, said Melissa Pate, an employee development professional at ADF International Inc., a major structural steel fabrication company in Great Falls that employs about 120 people. Given ADF’s aging workforce, Pate said, the company wants both to add entry-level welders and improve the skills of workers it has.

Pate co-created the seven-week welding course at Great Falls College with school officials and was the lead instructor for the first years. She still regularly visits the class, where students are eager to chat about potential jobs.

There are no math or English classes required as there would be in an associate degree program, she said. “We’re not going to ask people to do a year-long program. And $3,000 is not a full college tuition.”

Kevin Washington, a 31-year-old originally from Chicago, is interning at ADF while he takes the welding course. Although he needed to start with such basics as learning how to use a tape measure and how to calculate the fractions needed in welding, he said, “Now I’m halfway to becoming an expert fabricator.”

**Related:** [As farming goes high-tech, universities grow new types of agricultural degrees](https://hechingerreport.org/as-farming-goes-high-tech-universities-grow-new-types-of-agriculture-degrees/)

In Missoula, Heidi Etter, the director of clinical services at Stillwater Hospice, said breaking the nursing program into smaller sections helps create better nurses because the students can get more experience in clinical work.

One reason colleges can offer short programs in nursing and welding is that each segment requires certification, making it easier to quantify skills for potential employers.

Creating the classes as noncredit also gives the schools maximum flexibility, said Bitterroot’s Berger, allowing them to customize class times without worrying about following a traditional college course schedule. Indeed, some nursing classes feature an asynchronous section in which students learn medical terms and knowledge on their own; they then gather for “skills days,” during which they learn individual health care tasks, hands on.

The school had to apply to the Montana Board of Nursing to get an exception for the new class’s format, said Gail Simpson, director of Bitterroot’s Licensed Practical Nursing program. Some other classes in the Year-to-Career program run at night or only on Fridays, because many of the building trade employers run four-day workweeks, said Lisa Blank, the executive director of workforce development at Flathead Valley Community College.

These somewhat odd class configurations mean that the present courses do not qualify for the federal government’s new Workforce Pell Grant program, Great Falls’ Jones said, because they don’t meet the requirements for instruction hours or the 8- to 14-week course length. Jones added that “some kinks will get figured out,” but the programs won’t change if meeting Pell requirements would make them untenable for Montana’s students.

Even though her welding class was “super fast-paced,” McCann said the whole experience has been “emotionally uplifting and empowering.”

“I have a daughter and two sons,” she said. “This is helping me break generational curses.”

[This story](https://hechingerreport.org/making-short-term-training-even-shorter-ultra-quick-credentials/) was produced by [The Hechinger Report](https://hechingerreport.org/), a nonprofit, independent news organization focused on inequality and innovation in education. Sign up for the [Hechinger higher education newsletter](https://hechingerreport.org/highereducation/).

Original story: https://hechingerreport.org/making-short-term-training-even-shorter-ultra-quick-credentials/`},{id:"demo-read-opinion-need-let-go",title:"OPINION: We need to let go of the idea that the four-year degree is the only legitimate destination after high school",summary:"A first-generation college graduate, now an ACT executive, argues that apprenticeships, trades and military service are real destinations, not fallbacks.",cover:"opinion-need-let-go",readMinutes:5,source:"partner",partnerName:"The Hechinger Report",byline:"Catherine Hofmann",originalPublishedAt:"2026-11-30T18:00:00.000Z",audience:"students",pinned:!1,url:"https://hechingerreport.org/opinion-let-go-of-the-idea-that-four-year-degree-is-the-only-legitimate-destination-after-high-school/",body:`This [story](https://hechingerreport.org/opinion-let-go-of-the-idea-that-four-year-degree-is-the-only-legitimate-destination-after-high-school/) was produced by [The Hechinger Report](https://hechingerreport.org/), a nonprofit, nonpartisan news outlet focused on education.

I grew up on a farm outside Louisville, Kentucky. I come from a long line of love, and a long line of hard work. And while nobody told me college wasn’t for me, nobody in my family had gone, either.

It just wasn’t the path I saw laid out in front of me — until I took the college entrance exam and began receiving letters from colleges in the mail. Four years later, I became the first in my family to earn a degree. It changed my life and my children’s lives.

I am a true believer in what higher education can do. But here is something I have come to understand in the years since: Going to college didn’t make me better than anyone who didn’t go. It made me different. I think about that a lot when I look at my two sons.

My first son, a serious student, always has his nose in a book. He’s at Indiana University studying finance. He is patient, methodical and happiest with a spreadsheet and a problem to solve. He’s exactly where he should be. He is what I call my “backpack kid.”

My second son is my “tool belt kid.” He graduated from high school last May. A month later, he was out in the field, welding. His work is technical, creative and in extraordinary demand. He shows up every day proud of what he does. Nobody in our family considers his path a fallback. Because it isn’t one.

**Related: Interested in innovations in higher education? Subscribe to our free biweekly** [higher education newsletter](https://hechingerreport.org/highereducation/).

Backpack or tool belt, both of my boys are thriving. What they needed wasn’t the same thing. Different doors, both worth opening.

That idea is at the heart of how we need to rethink what we tell students, and ourselves, about life after high school. For decades, we handed every student the same key and told them it opened the door to a good life.

That key was labeled “college,” and for a lot of students, myself included, it absolutely worked. The college-for-all era was rooted in something generous: the belief that every student deserves a shot at opportunity.

But somewhere along the way, we stopped asking whether there is only one key and only one door. We just kept handing out the same key.

Today, students are voting with their feet for something different. They are choosing apprenticeships, technical credentials, military service, trade programs and other workforce pathways at growing rates.

They are making these choices because they have weighed their options and have a clear-eyed view of a future they actually want.

Faced with the prospect of high student loan debt, a job market reshaped by automation and AI and a growing demand for skills honed and proven through credentialing, many young people are making the kind of smart, deliberate choices that our old systems weren’t designed to honor. Historically, we’ve focused on what students lack rather than celebrating what they have.

For example, among students who took the ACT and the ACT [career readiness](https://www.act.org/content/act/en/products-and-services/act-workkeys/act-workkeys-assessments.html) assessments, [1 in 3 demonstrated readiness](https://www.act.org/content/dam/act/unsecured/documents/multiple-measures-of-college-and-career-readiness.pdf) for the workforce immediately after high school graduation but were not yet able to demonstrate college readiness, according to [ACT](https://www.act.org/content/act/en/research/services-and-resources/data-and-visualization/grad-class-database-2026.html) data.

What that means is that there are many students who have a valid path to a successful future but are overlooked by the college-focused system entirely. We’re looking at young people who’ve demonstrated work readiness and telling them they’re not ready for anything.

Fixing the outdated assumption that college readiness is the only on-ramp for success doesn’t mean abandoning higher education. Not even close. Colleges and universities will continue to serve students who need and want four-year and advanced degrees. They’ll also increasingly serve adult learners seeking to retrain and reskill throughout their careers. That’s not going away.

High school graduates who choose to work after high school aren’t abandoning college, either. Many gain valuable work and life experiences that enable them to make informed choices (not to mention, wise financial investments) if they pursue a degree down the road.

**Related:** [COLUMN: As careers, college and the workforce change rapidly, should high schools evolve? Help us find out ](https://hechingerreport.org/column-careers-college-high-schools-evolve/)

We need to let go of the idea that the four-year degree is the only legitimate destination after high school, something [Jobs for the Future](https://www.jff.org/) recognizes by describing what’s happening now as [“the big blur”](https://www.jff.org/idea/big-blur/) — in which the lines between learning and working are dissolving.

K-12, higher education and workforce systems that used to run on separate tracks are finding ways to serve the same learners at different points in their journeys.

We need to design for that. Better alignment between traditional academics and workforce-oriented curriculum. More bridge programs to help high school students navigate from their classrooms to college campuses, or from their classrooms to careers. Smarter use of assessment data to guide every learner along every path.

Readiness isn’t about preparing for one particular path. It’s about being ready to build a sustainable life we can be proud of — and all our choices and experiences are part of that story. It’s time our education systems started telling that story, too.

Catherine Hofmann is ACT Education’s chief partnership and growth officer. Her career includes gifted program management in the Oklahoma State Department of Education and serving as an assistant principal and teacher in Choctaw, Oklahoma.

Contact the opinion editor at opinion@hechingerreport.org.

This story about college and career readiness was produced by [The Hechinger Report](https://hechingerreport.org/special-reports/higher-education/), a nonprofit, independent news organization focused on inequality and innovation in education. Sign up for Hechinger’s [weekly newsletter](https://hechingerreport.org/weeklynewsletter/).

Original story: https://hechingerreport.org/opinion-let-go-of-the-idea-that-four-year-degree-is-the-only-legitimate-destination-after-high-school/`},{id:"demo-read-adhd-diagnosis-map-guide",title:"An ADHD diagnosis can be a map to guide a person through challenging territory – not to avoid it altogether",summary:"A psychiatrist explains how students with ADHD can use their diagnosis to plan around hard tasks, with the right support, instead of avoiding them.",cover:"adhd-diagnosis-map-guide",readMinutes:7,source:"partner",partnerName:"The Conversation",byline:"Deldhy Nicolás Moya Sánchez, Universidad Nacional Autónoma de México (UNAM)",originalPublishedAt:"2026-11-05T18:00:00.000Z",audience:"everyone",pinned:!1,url:"https://theconversation.com/an-adhd-diagnosis-can-be-a-map-to-guide-a-person-through-challenging-territory-not-to-avoid-it-altogether-293507",body:`Picture a young person who walks out of my office with a new ADHD diagnosis and feels relief. There is finally a name for years of missed deadlines and unfinished paperwork.

A few weeks later, they use that name to end an argument at home about an unmade bed and a pile of unopened mail, saying, “I can’t do that, I have ADHD.”

In another scenario, a student asks me for a medical note excusing them from a written assignment. Not extra time, not a quieter room, not help breaking the work into steps: They want the assignment dropped.

I often see both situations in my Mexico City clinic. They raise the same question: Does a diagnosis of attention-deficit/hyperactivity disorder explain why a task is harder? Usually, yes. Does it settle which tasks the person should stop attempting? Rarely.

I am a [liaison psychiatrist](https://psiquiatra-cdmx.eutimya.org/) at the National Medical Center “20 de Noviembre” in Mexico City and a professor of medicine at the National Autonomous University of Mexico. [My work](https://orcid.org/0000-0002-7989-4646) deals with [how psychiatric diagnoses land in a person’s daily life](https://scholar.google.com/citations?user=fAmCp1QAAAAJ&hl=es), including [how anxiety and ADHD can mask each other](https://theconversation.com/anxiety-and-adhd-can-overlap-heres-how-to-untangle-these-widespread-mental-health-disorders-271124). I sign several of those school and work notes every week.

Researchers have started to measure something I see constantly in the clinic: how much room a diagnosis takes up in how a person sees themselves.

Used as a map, a diagnosis shows where the difficult ground is and the best route through it. For instance, mornings may be when a patient falls apart, so we plan for them: medication, more structure and a few skills to practice. Used as an alibi – an excuse to avoid blame – a diagnosis marks the whole territory as off-limits.

Research suggests these two uses lead to very different lives: one in which someone gets through the day and another that shrinks around the diagnosis.

## When the label takes up all the room

Psychologists who study chronic illness use the term “[illness identity](https://www.psychologytoday.com/us/blog/chronically-me/202207/4-illness-identity-states-and-how-work-them)” for how far a diagnosis gets folded into a person’s sense of self.

A Belgian study of adolescents and young adults who have Type 1 diabetes [described four ways a person can relate to a diagnosis](https://doi.org/10.2337/dc15-2559): rejection, which is acting as though the diagnosis is not there; acceptance, which is “this is part of me, but only part”; enrichment, which is “it taught me something”; and engulfment, which is when it overshadows everything else.

Engulfment is high when someone can no longer describe who they are, what they want or what they are good at without the diagnosis taking precedence. The condition stops being something they have and becomes how they define themselves.

In 2025, an Israeli team surveyed 154 adolescents with ADHD about how much [their diagnosis had shaped their sense of self](https://doi.org/10.1038/s41598-025-26963-5). The researchers found that how engulfed participants felt predicted their quality of life more strongly than how severe their symptoms were. Of the four patterns, engulfment was the only one that explained why more severe symptoms coincided with a worse life.

The same research group found a similar pattern in a second study. In 66 adolescents, the more the diagnosis had taken over, the worse participants did on [executive functioning, self-management and quality of life measures](https://doi.org/10.3390/children12111532) – in plain terms: planning ahead, starting a task and running their own routines.

These are snapshots, not experiments. They show that self-identity and well-being are linked, but they cannot tell us which one is driving the other. Even so, the pattern matches what parents describe to me as the moment their child stops saying “This is hard for me” and starts saying “This is what I am.”

## ‘It’s my brain’ can dampen effort

The [brain differences in people with ADHD are real](https://theconversation.com/adhd-brains-present-unique-challenges-but-the-condition-is-highly-treatable-a-primary-care-nurse-practitioner-with-adhd-explains-the-science-230062). Yet the way clinicians, teachers and parents explain a diagnosis can feed a disempowering loop.

Meta-analyses pool the results of many studies. One, co-authored by University of Melbourne psychologists, found that when a mental health problem is explained in biological terms – as a matter of genes or brain chemistry – [blame goes down](https://doi.org/10.1016/j.socscimed.2013.07.017), which is good.

But a second meta-analysis, by another group of psychologists from Melbourne, found that brain-based explanations [raise pessimism about recovery](https://doi.org/10.1186/s41235-018-0136-1), which is not good.

The same explanation that lifts the blame can also lower the expectation of change.

## Avoiding something usually makes it more threatening

One type of support can keep someone engaged with a task they find hard: an essay broken into steps with a deadline for each one, or a teacher who checks in at the start of a lesson rather than at the end. Another kind can take the task away.

The first builds skill. The second teaches that the task really is impossible.

Researchers who study childhood anxiety call that second kind “[family accommodation](https://doi.org/10.1002/da.21998),” and they mean something specific: A household gradually reorganizes itself so the child never has to face what frightens them. Someone answers the phone for the teenager who dreads phone calls, or the family stops having people over because visitors make the child anxious.

In schools, “accommodation” means something else: a change to the setting, such as extra time or a quieter room, so the student can still do the task. To avoid confusion, I call this school version “support.”

Nobody is asking families to be harsher or less understanding. But a Spanish meta-analysis found that the pattern of removing the feared situation is linked to [more severe anxiety in children and adolescents](https://doi.org/10.1007/s10578-020-00987-6).

A randomized trial showed that treating only the parents [worked as well as treating the child](https://doi.org/10.1016/j.jaac.2019.02.014). Parents were taught to respond supportively while stepping back from rescuing their child from what frightened them.

Teachers and school staff can also steer students away from hard tasks, often without realizing it. When a panel of experts reviewed school supports given to 76 anxious students in treatment, some pushed the student [toward the difficult task and others pushed them away from it](https://doi.org/10.1016/j.janxdis.2022.102603). Students with social anxiety most often got the ones that let them skip exactly what they feared: being seen and heard by their classmates.

## Support and treatment are not the same thing

Educational supports are by far the most common response to ADHD in schools. Many families ask me for a letter requesting extra time on exams. One study found [improved reading comprehension for college students with ADHD](https://doi.org/10.1177/1087054713483308) – but about as much improvement for their peers without the disorder. So extra time helps, but not the way a treatment does.

Most supports [show no benefit specific to students with the disorder](https://doi.org/10.1016/j.jaac.2020.07.891). That does not make them useless; several help any student. It means they are not treatment: A student can have numerous supports for years while the attention problem stays where it was.

After a diagnosis, the practical work focuses on medication, therapy, structure and [a list of tasks that are broken down into smaller parts](https://theconversation.com/for-adults-with-adhd-or-even-those-with-just-some-symptoms-using-smart-strategies-to-start-and-complete-tasks-can-make-all-the-difference-271332). I hand every patient that list, written down, before they leave.

## Where this leaves the person in my office

When I write a school or work note, three things belong in it. First, the specific task the person struggles with. Second, the support that keeps them engaged with that task rather than away from it. Third, a date to review it: a support nobody looks at again stops being a clinical decision and becomes a permanent feature of someone’s life.

A good diagnosis does not remove responsibility. It moves it. The question stops being: “Why can’t I?” Rather, it becomes: “What do I work on, and with what help?”

The young person who learned to say “I can’t, I have ADHD” is not wrong about the diagnosis. They just have the rest of the sentence left to write.

This article is republished from The Conversation under a Creative Commons license. Read the original article: https://theconversation.com/an-adhd-diagnosis-can-be-a-map-to-guide-a-person-through-challenging-territory-not-to-avoid-it-altogether-293507`},{id:"demo-read-new-farmers-america-taught",title:"New Farmers of America taught Black boys to envision futures in agriculture when racism made it difficult to imagine",summary:"How a Black high school club from 1935 to 1965 opened careers in agriculture, and the groups carrying that work on for young people today.",cover:"new-farmers-america-taught",readMinutes:6,source:"partner",partnerName:"The Conversation",byline:"Bobby J. Smith II, Associate Professor of African American Studies, University of Illinois Urbana-Champaign",originalPublishedAt:"2026-12-01T18:00:00.000Z",audience:"everyone",pinned:!1,url:"https://theconversation.com/new-farmers-of-america-taught-black-boys-to-envision-futures-in-agriculture-at-a-time-when-racism-made-it-difficult-to-imagine-295126",body:`When [Alfred L. Parks](https://www.aaea.org/about-aaea/awards-and-honors/aaea-fellows/previous-aaea-fellows/alfred-parks) and Freddie L. Richards were growing up in the rural, segregated South in the 1950s and ’60s, agriculture was widely seen by Black families as a trap – a legacy of slavery and sharecropping to be escaped, not embraced.

Yet both men went on to become leaders in the field: Parks as a leading agricultural economist at [Prairie View A&M University](https://www.pvamu.edu/), and Richards as the dean of the [College of Agriculture, Food and Natural Resources](https://www.pvamu.edu/cafnr/) at the same university.

Both men credited their careers to the same high school club: the New Farmers of America.

Largely forgotten today, the New Farmers of America was the first national high school student organization in the U.S. exclusively for Black farm boys studying vocational agriculture in public schools. It operated in 18 states – mostly in the South, but it had chapters as far north as New Jersey.

From 1935 to 1965 it empowered rural Black boys to pursue careers as farmers and agricultural professionals through a customized, hands-on curriculum focused on leadership training, professional development and community outreach. At its height, the New Farmers of America had more than 55,000 members.

In 1965, to comply with the [Civil Rights Act of 1964](https://www.archives.gov/milestone-documents/civil-rights-act), it dissolved into the predominantly white [National Future Farmers of America Organization](https://www.ffa.org/about/), the student leadership development component of the U.S. [agricultural education](https://www.thencae.org/what-is-agricultural-education) system.

As a [scholar of Black agricultural history](https://afro.illinois.edu/directory/profile/bobbyjs2) and a Prairie View alumnus mentored by Dr. Parks and Dr. Richards, I spent the past seven years researching this organization for my 2026 book, “[Black Farm Boys: The Untold Story of the New Farmers of America](https://uncpress.org/9781469696935/black-farm-boys/).”

The organization taught Black boys to envision futures in agriculture at a time when racism, educational inequality and exclusion from agriculture made those futures difficult to imagine. That lesson remains deeply relevant today, as some young Black people are working to reclaim their agricultural heritage, while thinking about ways to shape the future of American agriculture.

## Dreaming in the face of oppression

The recent history of slavery [and sharecropping](https://www.history.com/articles/sharecropping) led Black families and communities to have negative associations with agriculture. Many young Black people viewed farming as a source of hardship rather than opportunity. They wanted to abandon farm life altogether.

Prominent Black sociologist [Charles S. Johnson](https://blackpast.org/african-american-history/johnson-charles-s-1893-1956/) documented this desire to escape agricultural labor in his [1941 research](https://archive.org/details/growingupinblack00john).

“Foremost in their minds was simply the desire to escape the drudgery of farm work,” he wrote, “which has kept and still keeps them and their families in a perpetual state of poverty.”

New Farmers of America’s story, then, grew out of generations of disenchanted but talented Black farm boys in rural Southern communities.

New Farmers of America was the most significant organization that helped rural young Black boys and men in the early and mid-1900s build agricultural knowledge and imagine new futures.

As millions of Black people joined the [Great Migration](https://www.archives.gov/research/african-americans/migrations/great-migration) by moving to Southern and Northern cities for work, New Farmers of America offered another path for Black boys who could not or did not want to leave their rural communities.

In 1927, Black farm boys who remained in Virginia founded [New Farmers of Virginia](https://ecommons.cornell.edu/entities/publication/f3ee82d5-a387-4c08-8f08-9ed7d9fd1715) clubs at Black high schools. They were advised by [George Washington Owens](https://kstatelibraries.pressbooks.pub/owensproject/), the first Black graduate of [Kansas State University](https://www.k-state.edu/) and longtime agriculture professor at [Virginia State University](https://www.vsu.edu/).

By 1935 the New Farmers of Virginia idea had spread across Southern and Eastern states, leading to the national New Farmers of America founding convention at [Tuskegee University](https://www.tuskegee.edu/) that August.

From 1935 to 1941 the New Farmers of America operated independently and expanded, backed by every state association. Each association, except New Jersey’s, established headquarters at a historically Black college or university designated as a [land-grant institution](https://www.1890foundation.org/1890-universities/) under the [Second Morrill Act of 1890](https://www.aamu.edu/about/our-history/morril-act-1890.html).

In 1941 the organization became part of the [U.S. Department of Education](https://www.ed.gov/), remaining so until 1965.

Against this backdrop, the New Farmers of America regularly held conventions, fairs, livestock judging contests, on-farm training demonstrations and summer camps. These events encouraged rural Black boys and young men to approach agriculture with a sense of curiosity and empowerment rather than shame.

Beyond the classroom and agricultural activities, local chapters of the New Farmers of America organized community banquets, such as the father-son banquet, along with music and quartet-singing contests, film screenings and, in some communities, their own basketball leagues.

## Reimagining agricultural futures

On the surface, New Farmers of America’s work consisted mostly of extracurricular activities.

But my research shows that the group’s mission also involved showing Black boys that agriculture could be empowering, uplifting and joyful. This approach drew on the advocacy of leading Tuskegee scientist [George Washington Carver](https://www.history.com/articles/george-washington-carver), who in his June 1910 book, “[Nature Study and Gardening for Rural Schools](https://archive.org/details/CAT31355485/page/n1/mode/2up),” urged Black educators to turn their classrooms into agricultural laboratories where students could discover a new relationship to the practice.

The Black teachers who advised New Farmers of America chapters treated this call as a mandate, creating activities that strengthened boys’ leadership and showed how agricultural education could improve their and their communities’ lives. New Farmers of America members learned up-to-date farming methods and management skills, from farm infrastructure development to irrigation techniques.

These young men learned from inspiring Black scientists, professors and teachers. Many of these professionals were also graduates of land-grant universities.

## A lasting legacy

New Farmers of America inspired Black boys like Dr. Parks and Dr. Richards to dream in one of the most unlikely places: agriculture.

The organization’s vision echoes in a growing global movement to encourage young Black people in urban and rural communities to participate in agriculture.

In North Carolina, [Sankofa Farms](https://www.sankofafarms.com/) – a farm that seeks to also improve people’s access to quality food – runs a year-round agricultural academy that helps young Black people learn about careers in agriculture. In Canada, the [Black Youth Farming Collective](https://www.blackyouthfc.ca/) promotes food security in Black communities through education and leadership development. In Nigeria, an organization called the [Youth Farmers Organization for Agricultural Development](https://youthfarmersnigeria.org/) empowers young Nigerians to learn about agriculture through innovation and partnerships.

Like the New Farmers of America, these organizations attract and develop Black talent, helping young people see agriculture differently – as a viable career option and as a way they can play a critical role in solving the challenges facing the global agricultural industry and their own communities.

This article is republished from The Conversation under a Creative Commons license. Read the original article: https://theconversation.com/new-farmers-of-america-taught-black-boys-to-envision-futures-in-agriculture-at-a-time-when-racism-made-it-difficult-to-imagine-295126`},{id:"demo-read-colleges-strain-students-others",title:"As some colleges strain for students, others with hot majors are bursting at the seams",summary:"Why students are choosing majors with clear job payoffs, from maritime academies and aviation to nursing and engineering, and what graduates there earn.",cover:"colleges-strain-students-others",readMinutes:10,source:"partner",partnerName:"The Hechinger Report",byline:"Jon Marcus",originalPublishedAt:"2026-11-30T18:00:00.000Z",audience:"students",pinned:!1,url:"https://hechingerreport.org/as-some-colleges-strain-for-students-others-with-hot-majors-are-bursting-at-the-seams/",body:`This [story](https://hechingerreport.org/as-some-colleges-strain-for-students-others-with-hot-majors-are-bursting-at-the-seams/) was produced by [The Hechinger Report](https://hechingerreport.org/), a nonprofit, nonpartisan news outlet focused on education.

CASTINE, Maine — The wooden sailing yacht Wizard, a 1930 Herreshoff just back from winning its division in the world’s biggest wooden boat regatta, glides under blue skies through the wide mouth of the Penobscot River and past historic colonial homes that crowd the shore like spectators.

The crew members’ self-assured expressions may reflect the setting or their sailing skills. But the young college students steering the classic vessel also know that — unlike [many undergraduates elsewhere](https://naceweb.org/research/reports/2026/job-outlook/spring-update/?ct=YToyOntzOjg6ImZvY3VzX2lkIjtpOjQ0O3M6NzoiY2hhbm5lbCI7YToxOntzOjU6ImZvY3VzIjtpOjQ0O319) these days — they have all-but-guaranteed jobs waiting for them, at salaries that will average nearly double what college graduates in general can expect to make.

More than 90 percent of graduates from the Maine Maritime Academy, where these sailors are enrolled, [have jobs within three months](https://mainemaritime.edu/about-mma/), the school says, most in marine-related industries with huge demand for workers. Their median annual income, four years later, [is $113,298](https://collegescorecard.ed.gov/school/?161299-Maine-Maritime-Academy), federal data shows. That’s nearly twice the $60,377 median earnings of college graduates in general.

A result: Maine Maritime this year welcomed its biggest entering class since it was established during World War II, according to the school. The roughly 1,200 applications represented a 27 percent jump since 2022, with just under 300 enrolled.

Quietly, with little notice, whether going to college is worth it in the workforce has gone from a rhetorical talking point to a central question many students now are asking when they pick where to apply and enroll. And programs and colleges that can prove a strong financial payoff are attracting rising application numbers and enrollment.

**Related: Interested in innovations in higher education? Subscribe to our free biweekly** [higher education newsletter](https://hechingerreport.org/highereducation/).

These include not only the nation’s six state and one federal maritime academies, whose enrollment collectively [started trending up](https://www.maritime.dot.gov/sites/marad.dot.gov/files/2025-12/MARAD%20Academies%20Annual%20Report%20-%202017-2025.pdf) in 2023, but also colleges and universities that focus on aviation and unmanned aerial vehicles, or drones, whose graduates are eagerly sought after in those other high-demand industries.

“It’s about the return on the investment,” Maine Maritime President Craig Johnson said, describing what’s been driving the rise in applications and enrollment there. “Parents aren’t willing to pay for educations that aren’t going to get their sons and daughters a good job.”

It may come as a surprise, but consumers haven’t always considered job placement rates and earnings when choosing a college, said BJ Adams, dean of enrollment management at Embry-Riddle Aeronautical University, where university data show that applications to the main campus in Daytona Beach are up 47 percent and enrollment has increased 24 percent since 2019.

“Strangely enough, 15 or 20 years ago, it wasn’t part of the thought process,” said Adams, whose institution’s graduates earn what federal figures show is an annual median income of [$93,582](https://collegescorecard.ed.gov/school/?133553-Embry-Riddle-Aeronautical-University-Daytona-Beach) four years after receiving their degrees in the high-demand fields of aviation, aeronautics and related areas.

Even if consumers did want to know about workplace payoffs in the past, there was limited information about them until the mid-2010s. Before then, families had to trust colleges’ promises that graduates would get good jobs at decent pay.

“There was this assumption — still a good assumption — that if you got a bachelor’s degree, you’d get a job,” said Richard Garrett, chief research officer at the higher education consulting firm Eduventures. “But now that there is all this data, students are asking tougher questions.”

**Related:** [Business, government and education leaders try to reinvent college from scratch](https://hechingerreport.org/business-government-and-education-leaders-try-to-reinvent-college-from-scratch/)

That is creating a situation in which some campuses are bursting at the seams, even as [small private colleges close](https://hechingerreport.org/more-than-a-quarter-of-private-colleges-are-at-risk-of-closing-new-projection-shows/) and some large universities [hemorrhage students and slash majors](https://www.nytimes.com/2026/04/01/nyregion/syracuse-university-degrees-eliminated.html).

Embry-Riddle, for example, is building a new residence hall at its flagship campus in Daytona Beach, and has added evening classes to get more use out of thinly stretched classroom space.

Going to sea, piloting drones or servicing or flying airplanes is not for everyone. But students are also increasingly choosing [majors related to health care and engineering](https://nscresearchcenter.org/final-spring-enrollment-trends/), which have a healthy need for workers, too, according to new figures from the National Student Clearinghouse Research Center.

Nursing programs last year had to [turn away 93,176 qualified applications](https://www.prnewswire.com/news-releases/schools-of-nursing-see-enrollment-increases-across-most-program-levels-signaling-strong-interest-in-nursing-careers-302766147.html), according to the American Association of Colleges of Nursing, partly because they [couldn’t find enough faculty](https://www.aacnnursing.org/Portals/0/PDFs/Reports/Faculty-Vacancy-Report-2025.pdf) or [clinical mentors](https://hechingerreport.org/top-level-nurses-cant-finish-their-degrees-because-of-a-severe-shortage-of-mentors/) to keep up with the demand.

The number of computer and information science majors, meanwhile, is way down, Clearinghouse figures show, as artificial intelligence [usurps many roles](https://hechingerreport.org/ai-fear-young-workers-hands-on-jobs/) in the tech industry. And the number of students enrolled in the humanities, which suffer from the perception that they don’t lead to jobs, [has fallen 28 percent](https://www.amacad.org/news/enrollment-data-signal-more-humanities-degree-declines-ahead) since 2015, with the decline speeding up since the pandemic.

Families “are thinking about college differently,” said Adams. “They’re not just thinking about the experience of it and worrying about getting a job afterwards. Now they’re coming in more focused. They’re saying, ‘Wow, my cousin just got a new Corvette or put an addition on their house. What is it they did again? They were a pilot? Hmmm, that’s a good career.’ ”

At Maine Maritime, workers are finishing a $105 million expansion of the pier for a new 525-foot, $330 million training ship, the State of Maine, and more sections of required courses have been added to keep up with the demand. There’s a $40 million renovation underway of the principal dormitory on the campus, with plans to build more housing.

The school is [adding a major in nuclear engineering](https://mainemaritime.edu/mariner/summer-2026/features/nuclear-engineering-technology-major/) to existing specialties including other kinds of engineering, transportation, management, science and logistics. This comes even as the nearby University of Maine is considering shutting down programs to close [a big budget deficit](https://umaine.edu/president/2026/09/important-update-regarding-fy28-budget-sept-17-2026/).

**Related:** [Pace of college closings picks up, with more projected](https://hechingerreport.org/pace-of-college-closings-picks-up-with-more-projected/)

With worldwide shipping [continuing to grow](https://maritimetrainer.com/blog/august-2026-maritime-review-key-industry-updates-safety-lessons-and-future-outlook) and the Trump administration trying to [revive American shipbuilding](https://www.whitehouse.gov/wp-content/uploads/2026/02/Restoring-Americas-Maritime-Dominance.pdf), some 125 employers were due at the academy’s fall job fair in this picturesque speck of a town at the end of a peninsula that juts from the rocky coast of Maine, Johnson said. That’s one for every two graduating seniors. Career advisers have to teach students not only interviewing skills, said Johnson, but how to politely turn down job offers.

Bollards, masts and anchors ornament the 35-acre campus, which slopes up from the waterfront near where the U.S. Navy in 1779 suffered [a devastating defeat to British forces](https://seahistory.org/wp-content/uploads/The-Very-Painful-Birth-of-the-US-Navy.pdf) during the Revolutionary War. First-year students, called midshipmen under guidance, or MUGs, are required to run, not walk, between classes and activities, wearing backpacks and uniforms of loose-fitting coveralls called boilersuits and greeting passersby with “sir” and “ma’am.”

Zach Hardy, a senior from Fairfax County, Virginia, didn’t want to go to college after high school. Then he and his parents toured the maritime academy, where the guides described graduates’ six-figure starting salaries.

“They were, like, ‘Hey, you can make this much,’ ” Hardy said. He held up both thumbs in imitation of his father’s immediate reaction.

“I didn’t want to go to a college somewhere, spend a lot of money and be in a lot of debt without knowing I would come out to a good job,” said Daniel Freudig, a sophomore from Mount Desert Island, Maine, as he took a break for lunch beside the water.

“Everyone is getting job offers,” said Freudig’s fellow sophomore and lunch companion, Mark Counts, of Little Rock, Arkansas. Counts was impressed to hear from upperclassmen he met at the maritime academy that “they had five or six offers lined up before they even graduated.”

Sawyer Inman was one of those. He finished at Maine Maritime in May and now works as a third mate on a civilian-operated transport vessel in Hawai’i. Inman, 22, had returned to visit the campus in a brand-new pickup.

When he was considering what to do after high school, “the biggest thing was ROI,” said Inman, using the acronym for return on investment. “I wanted to go somewhere where I knew I’d make a decent living when I graduated.”

Caitlyn Lamb knew another graduate — a cousin who invested her salary and retired in her 30s. “Not many people can do that,” said Lamb, of Cushing, Maine, who is now a senior and among the 20 percent of the students here who are women. After high school, she said, “I was looking for any way to set myself up for a successful future where I didn’t have to worry financially.” Asked about her prospects as she worked on a lathe in the machine shop, Lamb laughed. “I’ll get a job,” she said confidently.

**Related:** [As college graduates fret over finding jobs, a record shortage of workers is projected](https://hechingerreport.org/as-college-graduates-fret-over-jobs-a-record-shortage-of-workers-is-projected/)

Aiden Moyer, a junior from Brooklyn, New York, said his top reason for enrolling here was also the high-paying career at the other end. “It was 100 percent about the payoff,” Moyer said.

That kind of motivation also keeps students focused on finishing on time, said Johnson, an alumnus himself who spent a long career at sea. The proportion of Maine Maritime students who earn degrees within four years is [nearly 59 percent](https://www.bangordailynews.com/2026/07/22/hancock/hancock-education/maine-maritime-academy-revises-graduation-rate/) — 15 percentage points above [the most recent available four-year graduation rate](https://nscresearchcenter.org/yearly-progress-and-completion/?hilite=completion) for public universities and colleges nationwide, as reported by the National Student Clearinghouse Research Center.

Some of Graham Higgins’ friends from his hometown in Sebec, Maine, “kind of went to college because it was what they were supposed to do,” said Higgins. Those former classmates “don’t have the same level of confidence” as he does since enrolling at Maine Maritime, where he is now a junior and knows that “there are plenty of jobs” at sea.

Not every college student or prospective student is fixated on careers, said Lisa Carlton, president of the Independent Educational Consultants Association, whose members advise prospective college students. Many are still more interested in campus size, location, social life and other characteristics.

But Carlton agreed that families are paying more attention to outcomes. Among other reasons, she said: “We have all this fear that AI is going to take everyone’s job. So that increases anxiety.”

(Not all maritime academies are booming, either. California State University Maritime Academy was [formally absorbed this fall](https://www.calstate.edu/csu-system/news/Pages/Explained-The-Integration-of-Cal-Maritime-and-Cal-Poly-at-San-Luis-Obispo.aspx) by California Polytechnic State University, San Luis Obispo because of falling enrollment and growing operating costs.)

Americans’ impatience for good career payoffs at more affordable prices is also showing up in the rush by universities and colleges [to add reduced-credit three-year bachelor’s degrees](https://hechingerreport.org/faster-thinner-colleges-bachelors-degree-three-years/) in mostly vocational disciplines.

The lesson, for other colleges and universities, said Johnson: They need to lean into the postgraduate payoffs and salaries prospective students can expect.

Even Maine Maritime is trying to do more of this, he said after meeting with his marketing staff to talk about a possible new slogan: “Education with a real return.”

“We want to get that out there more,” said Johnson.

The students on the campus seemed to have already gotten the message.

Senior AJ Powers of Sandwich, Massachusetts, said he’s deciding between two job offers to work aboard tanker ships after he graduates next spring.

Wearing a life jacket and hard hat for a firefighting and search-and-rescue exercise aboard the academy’s new training ship, Powers said he’s also looking forward to something else that many young people say they want but don’t always get: adventure.

“Everyone says, ‘In my 20s I want to see the world,’ ” he said. “And we get to actually do it.”

Contact writer Jon Marcus at 212-678-7556, jmarcus@hechingerreport.org or jpm.82 on Signal.

This story about [in-demand college majors](https://hechingerreport.org/as-some-colleges-strain-for-students-others-with-hot-majors-are-bursting-at-the-seams/) was produced by [The Hechinger Report](https://hechingerreport.org/special-reports/higher-education/), a nonprofit, independent news organization focused on inequality and innovation in education. Sign up for our [higher education newsletter](https://hechingerreport.org/highereducation/).

Original story: https://hechingerreport.org/as-some-colleges-strain-for-students-others-with-hot-majors-are-bursting-at-the-seams/`}],Q=864e5,f="/demo/community";function i(e,t=12,a=0){const o=new Date(Date.now()+e*Q);return o.setHours(t,a,0,0),o.toISOString()}function _(e){return e?e.map(({body:t,url:a,...o},r)=>({...o,publishedAt:i(-r,9),yourOrganization:!1})):J.map((t,a)=>({id:t.id,title:t.title,summary:t.summary,coverUrl:t.cover?`${f}/reads/${t.cover}.jpg`:null,logoUrl:null,readMinutes:t.readMinutes,source:t.source,partnerName:t.partnerName,publishedAt:i(-a,9),byline:t.byline,originalPublishedAt:t.originalPublishedAt,yourOrganization:!1,pinned:t.pinned,audience:t.audience}))}function Me(){const e="https://www.pulseofp3.org";return[{id:"demo-event-health",title:"Health careers night",summary:"Meet nurses, techs and physicians from local hospitals.",coverUrl:`${f}/ev-sim.jpg`,logoUrl:null,startsAt:i(2,17,30),endsAt:i(2,19,30),location:"Riverbend State campus",host:"Riverbend State University",url:e,yourOrganization:!0,pinned:!1,audience:"everyone"},{id:"demo-event-resume",title:"Resume lab: bring a draft",summary:"Mentors review resumes live, one at a time.",coverUrl:`${f}/ev-table.jpg`,logoUrl:null,startsAt:i(4,11),endsAt:i(4,12),location:"Online",host:"P3",url:e,yourOrganization:!1,pinned:!1,audience:"everyone"},{id:"demo-event-aid",title:"Financial aid night",summary:"FAFSA, scholarships and how to compare offers.",coverUrl:`${f}/ev-assembly.jpg`,logoUrl:null,startsAt:i(7,18),endsAt:i(7,19),location:"Online",host:"P3",url:e,yourOrganization:!1,pinned:!1,audience:"students"},{id:"demo-event-fair",title:"College fair prep",summary:"What to ask every table, and how to follow up.",coverUrl:`${f}/ev-hall.jpg`,logoUrl:null,startsAt:i(11,18),endsAt:i(11,19),location:"Online",host:"P3",url:e,yourOrganization:!1,pinned:!1,audience:"students"},{id:"demo-event-orientation",title:"Mentor orientation",summary:"How P3 works, what students ask, and how to answer.",coverUrl:`${f}/ev-assembly.jpg`,logoUrl:null,startsAt:i(2,12),endsAt:i(2,13),location:"Online",host:"P3",url:e,yourOrganization:!1,pinned:!1,audience:"mentors"},{id:"demo-event-meetup",title:"Mentor meetup",summary:"An evening with other P3 mentors.",coverUrl:`${f}/ev-hall.jpg`,logoUrl:null,startsAt:i(9,18),endsAt:i(9,20),location:"Riverbend State campus",host:"P3",url:e,yourOrganization:!1,pinned:!1,audience:"mentors"}]}function xe(){const e=t=>`${f}/logos/${t}.png`;return[{id:"demo-spot-csu",title:"Visit Chicago State: campus tours",summary:"One-hour campus tours with an admissions conversation, Tuesday to Thursday.",logoUrl:e("csu"),coverUrl:null,partnerName:"Chicago State University",url:"https://www.csu.edu/admissions/undergraduate/campus_tour.htm",yourOrganization:!1,pinned:!1,audience:"everyone"},{id:"demo-spot-champs",title:"CHAMPS In Community",summary:"Free mentoring for boys and young men of color, ages 12 and up, at three Chicago-area sites.",logoUrl:e("champs"),coverUrl:null,partnerName:"CHAMPS Mentoring",url:"https://champsmentoring.com/champs-in-community",yourOrganization:!1,pinned:!1,audience:"everyone"},{id:"demo-spot-hood",title:"Youth Programming",summary:"Entrepreneurship training, tutoring, college and career coaching, and summer internships in Woodlawn.",logoUrl:e("project-hood"),coverUrl:null,partnerName:"Project H.O.O.D.",url:"https://projecthood.org/youth-programming",yourOrganization:!1,pinned:!1,audience:"everyone"},{id:"demo-spot-s2s",title:"Health careers for student-athletes",summary:"Tutoring and mentoring from medical students and college athletes, plus hands-on medical experiences.",logoUrl:e("sneakers-to-scrubs"),coverUrl:null,partnerName:"Sneakers to Scrubs",url:"https://www.sneakers2scrubs.org/our-model",yourOrganization:!1,pinned:!1,audience:"everyone"}]}const K=[{id:"demo-q-major",source:"student",question:"How do I pick a major when I like two different fields?",answered:!1,createdAt:i(-2,10),votes:24,voted:!0,pinned:!1},{id:"demo-q-first-meeting",source:"p3",question:"What should I ask in my first meeting with a mentor?",answered:!1,createdAt:i(-4,15),votes:17,voted:!1,pinned:!1},{id:"demo-q-essay",source:"student",question:"How do I make my scholarship essay stand out?",answered:!1,createdAt:i(-5,11),votes:15,voted:!1,pinned:!1},{id:"demo-q-gap-year",source:"student",question:"Is a master's degree worth it during a gap year?",answered:!0,createdAt:i(-12,9),votes:12,voted:!1,pinned:!1},{id:"demo-q-internship-late",source:"student",question:"Is it too late to apply for summer internships?",answered:!1,createdAt:i(-1,16),votes:6,voted:!1,pinned:!1}];function I(e,t){return t==="everyone"?!0:e==="mentor"?t==="mentors":t==="students"}function F(e="mentee",t){const a=l=>e==="mentor"?{...l,yourOrganization:!1}:l,o=_(t).filter(l=>I(e,l.audience)).map(a),r=Me().filter(l=>I(e,l.audience)).sort((l,y)=>l.startsAt.localeCompare(y.startsAt)).map(a),n=xe().filter(l=>I(e,l.audience)).map(a),c=new Date(Date.now()-7*Q).toISOString(),p=[...o,...r].filter(l=>"publishedAt"in l&&l.publishedAt>=c).length;return{reads:o,events:r,spotlights:n,newThisWeek:p}}function H(e,t="mentee",a){for(const o of a?[a,null]:[null]){const r=_(o).find(c=>c.id===e&&I(t,c.audience));if(!r)continue;const n=o?o.find(c=>c.id===e):J.find(c=>c.id===e);return{...r,body:(n==null?void 0:n.body)??"",url:(n==null?void 0:n.url)??null}}return null}function U(e){return{available:!0,items:[...K].sort((a,o)=>e==="top"&&a.votes!==o.votes?o.votes-a.votes:o.createdAt.localeCompare(a.createdAt))}}function Re({questionId:e,up:t}){const a=K.find(o=>o.id===e);return a?(a.voted!==t&&(a.votes+=t?1:-1,a.voted=t),{questionId:e,count:a.votes,voted:a.voted}):{questionId:e,count:0,voted:!1}}const Be=["community","feed"],Ee=e=>["community","questions",e];function T(){return g()||ce()}const C=["community","demo-reads"],Ne=6e4;async function N(e){try{return await e.fetchQuery({queryKey:C,queryFn:ue,staleTime:Ne,retry:!1})}catch{return e.getQueryData(C)??null}}function Xe(e){g()&&N(e)}function G(e,t){var o;const a=e.getQueryData(C)??null;return{initialData:z(()=>t(a)??void 0),initialDataUpdatedAt:a?((o=e.getQueryState(C))==null?void 0:o.dataUpdatedAt)??0:0}}const D=(e,t)=>de(t)&&e<2;function et(){const{role:e}=P(),t=B();return k({queryKey:[...Be,e],queryFn:async()=>g()?F(e,await N(t)):me(),...G(t,a=>F(e,a)),enabled:T(),staleTime:6e4,retry:D})}function tt(e){return k({queryKey:Ee(e),queryFn:()=>g()?Promise.resolve(U(e)):pe(e),initialData:z(()=>U(e)),enabled:T(),staleTime:3e4,retry:D})}function at(e){const{role:t}=P(),a=B();return k({queryKey:["community","read",e,t],queryFn:async()=>{if(!g())return ge(e);const o=H(e,t,await N(a));if(o)return o;throw new u(404,"NOT_FOUND","Not found.")},...G(a,o=>H(e,t,o)),enabled:T()&&e.length>0,retry:D})}function De(e){const t={};for(const a of e){let o=0;for(const r of a)o=(o*31+r.charCodeAt(0))%997;t[a]=3+o%22}return{counts:t,mine:[]}}function ot(e){const t=[...new Set(e)].sort().slice(0,50);return k({queryKey:["community","votes",t.join(",")],queryFn:()=>g()?Promise.resolve(De(t)):we(t),enabled:T()&&t.length>0,staleTime:6e4,retry:!1})}const Oe=new Set,qe=[];function Y(e){return k({queryKey:["community","hidden"],queryFn:be,enabled:T()&&!g(),staleTime:6e4,retry:!1,select:e})}function nt(){return Y(e=>new Set(e.ids)).data??Oe}function st(){return Y(e=>e.pinned).data??qe}function rt(){const e=B();return Z({mutationFn:t=>g()?Promise.resolve(Re(t)):Te(t),onMutate:async({questionId:t,up:a})=>{await e.cancelQueries({queryKey:["community","questions"]});const o=e.getQueriesData({queryKey:["community","questions"]});return e.setQueriesData({queryKey:["community","questions"]},r=>r&&{...r,items:r.items.map(n=>n.id===t&&n.voted!==a?{...n,voted:a,votes:n.votes+(a?1:-1)}:n)}),{previous:o}},onError:(t,a,o)=>{for(const[r,n]of(o==null?void 0:o.previous)??[])e.setQueryData(r,n)},onSuccess:t=>{j("QuestionUpvoted",{QuestionID:t.questionId,Upvoted:t.voted,QuestionSource:Ce(t.questionId)}),e.setQueriesData({queryKey:["community","questions"]},a=>a&&{...a,items:a.items.map(o=>o.id===t.questionId?{...o,voted:t.voted,votes:t.count}:o)})}})}export{ke as M,_e as a,Ye as b,Ke as c,Ze as d,tt as e,at as f,ot as g,nt as h,st as i,rt as j,Xe as p,Qe as r,L as s,Ge as t,et as u};
