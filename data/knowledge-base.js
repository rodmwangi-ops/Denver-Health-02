// Denver Health Leader Navigator - Knowledge Base
// All documents chunked and tagged for intelligent retrieval

const KNOWLEDGE_BASE = {
  // Document metadata
  documents: [
    { id: 'leader-guide', name: 'Leader Resource Guide', type: 'guide' },
    { id: 'coaching-model', name: 'Denver Health Coaching Model', type: 'framework' },
    { id: 'admin-leave', name: 'Administrative Leave Tip Sheet', type: 'procedure' },
    { id: 'leadership-norms', name: 'Leadership Norms', type: 'policy' },
    { id: 'feedback', name: 'What is Feedback', type: 'framework' },
    { id: 'lead', name: 'What is LEAD', type: 'framework' },
  ],

  // Knowledge chunks with tags for retrieval
  chunks: [
    // ============ LEADERSHIP NORMS ============
    {
      id: 'norms-overview',
      source: 'leadership-norms',
      tags: ['norms', 'leadership', 'expectations', 'culture', 'values'],
      title: 'Leadership Norms Overview',
      content: `Leadership norms are a set of rules or operating principles that shape team members' interactions. They establish clear, agreed-upon behavior, how the work will get done, and what team members can expect of each other.

Having a set of norms that a team consistently follows:
- Helps team members be clearer about each other's intentions
- Increases trust
- Saves time
- Decreases backbiting and politics
- Sets a clear operational compass for the rest of the organization`
    },
    {
      id: 'norm-alignment',
      source: 'leadership-norms',
      tags: ['norms', 'alignment', 'strategy', 'goals', 'commitment'],
      title: 'Leadership Norm: Alignment',
      content: `ALIGNMENT: We clarify and commit to taking action and applying resources to achieve the organization's strategic goals.

This means leaders:
- Commit to organizational strategic goals over personal preferences
- Apply resources effectively toward shared objectives
- Take action aligned with Denver Health's mission
- Ensure team efforts support organizational direction`
    },
    {
      id: 'norm-accountability',
      source: 'leadership-norms',
      tags: ['norms', 'accountability', 'ownership', 'responsibility', 'performance'],
      title: 'Leadership Norm: Accountability',
      content: `ACCOUNTABILITY: We demonstrate a strong sense of ownership by holding self and team accountable to the organization's mission, vision, values, and strategy in pursuit of organizational excellence.

This means leaders:
- Take ownership of decisions and outcomes
- Hold themselves to the same standards as their team
- Address performance issues directly and promptly
- Don't shift responsibility to HR or others
- Own their messaging ("I decided" not "HR told me")`
    },
    {
      id: 'norm-team',
      source: 'leadership-norms',
      tags: ['norms', 'team', 'collaboration', 'success', 'together'],
      title: 'Leadership Norm: Team',
      content: `TEAM: We commit to make each other successful. We individually succeed when the entire team succeeds. We succeed and fail together as a team. We are all connected.

This means leaders:
- Prioritize collective success over individual recognition
- Support colleagues across departments
- Share information and resources
- Celebrate team wins, not just individual achievements
- Take collective responsibility for failures`
    },
    {
      id: 'norm-respect',
      source: 'leadership-norms',
      tags: ['norms', 'respect', 'humility', 'perspectives', 'inclusion', 'diversity'],
      title: 'Leadership Norm: Respect',
      content: `RESPECT: We acknowledge expertise and collaborate with humility to foster an environment where everyone is valued, and the sharing of different perspectives is welcomed.

This means leaders:
- Listen before speaking
- Value expertise regardless of title or tenure
- Welcome different viewpoints
- Create psychological safety for honest dialogue
- Approach situations with curiosity, not judgment`
    },

    // ============ COACHING MODEL ============
    {
      id: 'coaching-overview',
      source: 'coaching-model',
      tags: ['coaching', '4cs', 'conversation', 'framework', 'performance', 'early intervention'],
      title: 'Denver Health Coaching Model Overview',
      content: `The Denver Health Coaching Conversation model uses the 4 Cs framework for strong performance, thriving teams, and a healthy culture.

The guiding principle is: "Seek First to Understand, Then to Be Understood"

The 4 Cs are:
1. CONNECT (WHY) - Build rapport, establish purpose
2. COMMUNICATE/CONTRIBUTE (WHAT) - Discuss current state, identify opportunities, establish mutual understanding
3. COMMIT (HOW) - Determine next steps, commit to action
4. CELEBRATE/RECALIBRATE (RESULTS) - Assess progress, celebrate achievements, explore adjustments

Use this model for early intervention before issues escalate to formal disciplinary action.`
    },
    {
      id: 'coaching-connect',
      source: 'coaching-model',
      tags: ['coaching', 'connect', 'rapport', 'opening', 'conversation start'],
      title: 'Coaching Step 1: Connect',
      content: `CONNECT (WHY) - The first step in a coaching conversation

Purpose:
- Build rapport with the employee
- Establish the purpose of the conversation
- Create psychological safety

How to Connect:
- Start with a genuine greeting
- Acknowledge their time
- State the purpose clearly but not threateningly
- Example: "Thanks for meeting with me. I wanted to talk with you about something I've observed and get your perspective."`
    },
    {
      id: 'coaching-communicate',
      source: 'coaching-model',
      tags: ['coaching', 'communicate', 'contribute', 'discuss', 'understand', 'feedback'],
      title: 'Coaching Step 2: Communicate/Contribute',
      content: `COMMUNICATE/CONTRIBUTE (WHAT) - The second step in a coaching conversation

Purpose:
- Discuss the current state objectively
- Identify areas of opportunity
- Add additional information
- Establish mutual understanding

How to Communicate:
- Describe specific behaviors you've observed (not personality)
- Use "I" statements
- Ask open-ended questions
- Listen to understand, not to respond
- Example: "I've noticed you've been late to three of our last five team meetings. Help me understand what's going on."`
    },
    {
      id: 'coaching-commit',
      source: 'coaching-model',
      tags: ['coaching', 'commit', 'action', 'next steps', 'agreement', 'plan'],
      title: 'Coaching Step 3: Commit',
      content: `COMMIT (HOW) - The third step in a coaching conversation

Purpose:
- Determine concrete next steps
- Get commitment to action
- Establish accountability

How to Commit:
- Collaboratively identify solutions
- Be specific about expectations
- Set a timeline
- Agree on follow-up
- Example: "What can we agree to going forward? Let's meet again in two weeks to check on progress."`
    },
    {
      id: 'coaching-celebrate',
      source: 'coaching-model',
      tags: ['coaching', 'celebrate', 'recalibrate', 'follow-up', 'progress', 'recognition'],
      title: 'Coaching Step 4: Celebrate/Recalibrate',
      content: `CELEBRATE/RECALIBRATE (RESULTS) - The fourth step in a coaching conversation

Purpose:
- Assess progress on commitments
- Celebrate achievements and improvements
- Explore adjustments if needed

How to Celebrate/Recalibrate:
- Acknowledge positive changes
- Recognize effort, not just results
- If issues persist, recalibrate approach
- Consider whether formal action is needed
- Example: "I've noticed a real improvement in the past two weeks. Thank you for making that effort."`
    },

    // ============ ABP POLICY ============
    {
      id: 'abp-overview',
      source: 'leader-guide',
      tags: ['abp', 'discipline', 'corrective action', 'accountability', 'policy'],
      title: 'Accountability Based Performance (ABP) Overview',
      content: `Accountability Based Performance (ABP) is Denver Health's formal disciplinary process.

Key Points:
- Used when coaching fails to evoke appropriate change
- Used when employee fails to meet organizational requirements and expectations
- Does NOT need to follow a progressive sequence
- DHHA uses ABP at whatever degree is deemed appropriate under the circumstances
- Leaders should partner with HR Employee Relations when considering ABP

ABP addresses: unsatisfactory attendance, overall job performance, violations of organizational requirements, misconduct, and inadequate performance.`
    },
    {
      id: 'abp-levels',
      source: 'leader-guide',
      tags: ['abp', 'discipline', 'levels', 'reminder', 'suspension', 'expectation setting'],
      title: 'ABP Levels Explained',
      content: `ABP Types and Levels:

1. EXPECTATION SETTING
   - Non-disciplinary discussion
   - Documents the conversation and expectations
   - First formal step, but not "discipline"

2. REMINDER 1
   - Corrective action to address non-compliance
   - First level of formal discipline
   - Documents specific issues and expectations

3. REMINDER 2
   - Equivalent to a final warning
   - Employee is NOT eligible for transfer or promotion for 6 months
   - Serious step before potential termination

4. SUSPENSION
   - Unpaid time off work
   - Employee is NOT eligible for transfer or promotion for 6-12 months
   - Often the last step before termination

IMPORTANT: ABP does NOT need to follow progressive sequence. A serious violation can warrant Reminder 2 or Suspension immediately.`
    },
    {
      id: 'abp-when-to-use',
      source: 'leader-guide',
      tags: ['abp', 'when', 'criteria', 'decision', 'coaching vs discipline'],
      title: 'When to Use ABP vs Coaching',
      content: `When to Use ABP vs Coaching:

USE COACHING WHEN:
- First time addressing the issue
- Employee seems unaware of the problem
- Issue is minor and correctable
- You believe conversation will resolve it
- No pattern of behavior exists

USE ABP WHEN:
- Coaching has already occurred without improvement
- Issue is serious enough to warrant formal documentation
- Pattern of behavior exists
- Policy violation occurred
- Safety or patient care is at risk
- Employee has been clearly told expectations and failed to meet them

IMPORTANT: Don't over-coach when formal action is needed. Delayed action undermines credibility and fairness.`
    },

    // ============ PIP ============
    {
      id: 'pip-overview',
      source: 'leader-guide',
      tags: ['pip', 'performance improvement', 'plan', 'competency', 'smart goals'],
      title: 'Performance Improvement Plan (PIP) Overview',
      content: `Performance Improvement Plan (PIP) is used when an employee cannot demonstrate competency in their role or as a process to improve inadequate job performance.

Key Points:
- Different from ABP - PIP is for skill/competency gaps, ABP is for behavior/policy
- Includes SMART goals (Specific, Measurable, Attainable, Relevant, Time-Based)
- Has a defined duration
- If performance doesn't meet expectations during PIP, may lead to termination
- If improvement isn't sustained after PIP ends, may lead to termination

PIP is a support tool, not just documentation for termination. The goal is genuine improvement.`
    },
    {
      id: 'pip-vs-abp',
      source: 'leader-guide',
      tags: ['pip', 'abp', 'difference', 'when to use', 'decision'],
      title: 'PIP vs ABP - When to Use Each',
      content: `PIP vs ABP - Choosing the Right Tool:

USE PIP WHEN:
- Employee lacks skills or competency for the role
- Performance gap is about ability, not willingness
- Employee needs structured development
- Issue is "can't do" rather than "won't do"
- Example: Nurse struggling with new charting system

USE ABP WHEN:
- Employee knows expectations but fails to meet them
- Issue is behavioral or policy-related
- Problem is "won't do" rather than "can't do"
- Attendance, conduct, or compliance issues
- Example: Nurse who knows policy but doesn't follow it

BOTH may be appropriate in some cases - consult HR Employee Relations.`
    },

    // ============ ADMINISTRATIVE LEAVE ============
    {
      id: 'admin-leave-overview',
      source: 'admin-leave',
      tags: ['administrative leave', 'investigation', 'suspension', 'process'],
      title: 'Administrative Leave Overview',
      content: `Administrative Leave is unpaid time away from work while an investigation takes place.

Key Points:
- NOT punitive - protects employee, organization, and investigation integrity
- Unpaid during investigation
- If allegations unsubstantiated, employee is paid for missed shifts at base rate
- Typically 7-10 business days
- Employee must remain available during scheduled shifts
- Cannot take another job during DHHA scheduled hours
- Cannot work remotely or be on DHHA property
- Must maintain confidentiality about the investigation
- Unsubstantiated allegations are NOT part of HR employee record`
    },
    {
      id: 'admin-leave-leader-dos',
      source: 'admin-leave',
      tags: ['administrative leave', 'dos', 'best practices', 'leader responsibilities'],
      title: 'Administrative Leave - Leader Dos',
      content: `Leader DO's During Administrative Leave:

✓ Provide clear communication about reasons for leave
✓ Explain that leave is unpaid but won't affect benefits
✓ Emphasize that leave is NOT punitive - it protects everyone
✓ Encourage cooperation with investigators (HR, Risk, Compliance)
✓ Reinforce confidentiality requirements
✓ Support employee with resources (RESTORE, WorkLife Partnership)
✓ Use vague language with coworkers ("John will be out for a few days")
✓ Check in with employee every 2 days (even just to say things are moving)
✓ Remind them unsubstantiated allegations won't be in their HR record
✓ Assure them DHHA will expedite the process`
    },
    {
      id: 'admin-leave-leader-donts',
      source: 'admin-leave',
      tags: ['administrative leave', 'donts', 'mistakes', 'avoid'],
      title: 'Administrative Leave - Leader Don\'ts',
      content: `Leader DON'Ts During Administrative Leave:

✗ Don't disclose details to other employees about why someone is on leave
✗ Don't give false assurances about the outcome ("I'm sure you'll be fine")
✗ Don't take on a role that replaces RESTORE or WorkLife Partnership services
✗ Don't discuss specifics of the investigation (you likely won't know them anyway)
✗ Don't make assumptions about guilt or innocence
✗ Don't allow the employee on property or working remotely`
    },
    {
      id: 'admin-leave-scripts',
      source: 'admin-leave',
      tags: ['administrative leave', 'scripts', 'talking points', 'what to say', 'conversation'],
      title: 'Administrative Leave - Scripts for Common Questions',
      content: `Scripts for Administrative Leave Conversations:

EMPLOYEE: "Why do I have to go out on leave?"
LEADER: "Administrative leave is necessary to ensure that a thorough and complete investigation can take place. This is standard procedure for all allegations of this nature. Leave is not punitive and protects you and the organization."

EMPLOYEE: "You don't think I did anything wrong, right?"
LEADER: "Administrative leave is not indicative of whether or not I think the allegations are true, but rather a procedure to ensure we can thoroughly evaluate the concerns."

EMPLOYEE: "How long will this take and will I be paid?"
LEADER: "An investigation typically takes 7-10 business days. You will not be paid while on leave. If claims are unsubstantiated, you will be paid at your base rate for any missed regularly scheduled shifts."

EMPLOYEE: "Does this go into my employee file?"
LEADER: "Allegations that are unsubstantiated are not part of your Denver Health HR employee record. Disciplinary action issued based on substantiation will be captured in your record."

EMPLOYEE: "Am I being fired?"
LEADER: "At this time, you are just out on administrative leave while an investigation takes place. Leave is not punitive and does not imply that the organization believes something did or did not occur."

EMPLOYEE: "Who will update me while I'm out?"
LEADER: "I will be in contact with you every two days or so to check in. I won't be able to discuss specifics about the investigation, but I will make sure you know things are moving along."

EMPLOYEE: "What will you tell my coworkers?"
LEADER: "I will simply tell the team that you will be out for the next few days. I will maintain confidentiality and ask that you do the same."`
    },

    // ============ FEEDBACK ============
    {
      id: 'feedback-overview',
      source: 'feedback',
      tags: ['feedback', 'performance', 'development', '6 cs', 'competencies'],
      title: 'Feedback Framework Overview',
      content: `Feedback is part of the LEAD process and includes analysis of team members' contribution within tasks, activities, and projects.

Key Points:
- Used for improvement AND reinforcement of positive actions
- Describes a behavior (not personality)
- Delivered in a timely window
- Direct and includes open-ended questions for clarity
- Can be formal (through Workday) or informal (ad hoc)

Why Feedback Matters:
- Reinforces strengths and accomplishments
- Helps alleviate pitfalls
- Provides direction and clarity
- Motivates improvement
- Encourages two-way conversation
- Provides purpose`
    },
    {
      id: 'feedback-6cs',
      source: 'feedback',
      tags: ['feedback', '6 cs', 'competencies', 'evaluation', 'performance criteria'],
      title: '6 Core Competencies for Feedback',
      content: `Team Member Core Competencies (6 Cs) for Feedback:

1. COLLABORATION
   - Enthusiastically commits to working with others toward shared goals
   - Actively listens to ideas
   - Makes decisions for best outcomes

2. CORE VALUES
   - Consistently demonstrates Denver Health values
   - Builds effective working relationships
   - Commitment to continuous learning

3. CUSTOMER FOCUSED
   - Considers internal and external customer input
   - Provides timely and attentive service
   - Represents Denver Health values positively

4. COMMUNICATION
   - Communicates ideas clearly
   - Shows curiosity and seeks to understand
   - Demonstrates respectful communication

5. CONSISTENCY AND RELIABILITY
   - Accepts responsibility for work outcomes
   - Completes tasks in appropriate timeframes
   - Timely, present, and engaged

6. CONTRIBUTION
   - Meets objectives for quality, quantity, service, timeliness
   - Actively seeks opportunities to contribute
   - Understands impact on team and organization`
    },
    {
      id: 'feedback-tips',
      source: 'feedback',
      tags: ['feedback', 'tips', 'how to', 'best practices', 'conversation'],
      title: 'Tips for Successful Feedback',
      content: `Tips for Successful Feedback:

1. DESCRIBE THE BEHAVIOR
   - Be specific about what you observed
   - Focus on actions, not personality
   - Example: "I noticed you interrupted twice during the meeting" not "You're rude"

2. DELIVER IN A TIMELY WINDOW
   - Address issues promptly while details are fresh
   - Don't wait for annual review
   - Don't ambush - schedule time if needed

3. BE CLEAR AND CONCISE
   - Don't bury the message
   - One topic per conversation
   - Avoid sandwich method (praise-criticism-praise)

4. USE "I" LANGUAGE
   - "I observed..." not "You always..."
   - "I was concerned when..." not "You made me feel..."
   - Takes ownership, reduces defensiveness

5. ASK OPEN-ENDED QUESTIONS
   - "Help me understand your perspective"
   - "What was happening for you?"
   - Seek first to understand`
    },

    // ============ LEAD PROCESS ============
    {
      id: 'lead-overview',
      source: 'lead',
      tags: ['lead', 'performance management', 'workday', 'development', 'evaluation'],
      title: 'LEAD Process Overview',
      content: `LEAD = Learn, Engage, Achieve, Develop

LEAD is a standard process and format for managers and employees to use in:
- Planning performance
- Monitoring progress
- Developing capabilities
- Evaluating results
- Recognizing achievements

Key Points:
- For team members at every level
- Implemented through Workday
- Focuses on outcomes and actions important for success
- Encourages authentic self-reflection
- Promotes discussion and collaboration between Leader and employee

LEAD provides structure for developing a high-performing, engaged workforce committed to Denver Health's strategic mission and goals.`
    },

    // ============ DECISION SUPPORT ============
    {
      id: 'decision-act-alone',
      source: 'leader-guide',
      tags: ['decision', 'act alone', 'leader responsibility', 'no hr needed'],
      title: 'When Leaders Can Act Alone',
      content: `Situations Leaders Can Handle Without HR:

✓ Performance feedback conversations (positive or constructive)
✓ Addressing tardiness/attendance (initial conversation)
✓ Clarifying job expectations
✓ Recognizing achievements and good work
✓ Informal coaching on behavior or performance
✓ Team communication issues
✓ Scheduling and workload discussions
✓ Career development conversations
✓ Setting goals and priorities

Remember: Most employee issues should be addressed by the leader first. Only escalate when coaching hasn't worked or the situation is serious.`
    },
    {
      id: 'decision-consult-hr',
      source: 'leader-guide',
      tags: ['decision', 'hr', 'consult', 'escalate', 'partner'],
      title: 'When to Consult HR First',
      content: `Situations Requiring HR Consultation Before Action:

⚠️ Considering any formal ABP action (Expectation Setting through Suspension)
⚠️ Performance issues persisting after coaching attempts
⚠️ Potential policy violations
⚠️ Employee complaints about discrimination or harassment
⚠️ Attendance issues requiring formal documentation
⚠️ Any situation involving potential termination
⚠️ Accommodation requests (ADA, religious, etc.)
⚠️ Leave of absence questions
⚠️ Employee requesting transfer due to conflict
⚠️ Compensation or classification questions`
    },
    {
      id: 'decision-immediate-hr',
      source: 'leader-guide',
      tags: ['decision', 'hr', 'immediate', 'emergency', 'escalate', 'serious'],
      title: 'Situations Requiring Immediate HR Involvement',
      content: `Situations Requiring IMMEDIATE HR/ER Involvement:

🚨 Safety concerns or threats of any kind
🚨 Harassment or discrimination allegations
🚨 Retaliation concerns
🚨 Substance abuse suspicion
🚨 Violence or weapons
🚨 Patient safety issues
🚨 Anything requiring investigation
🚨 Sexual harassment allegations
🚨 Theft or fraud suspicion
🚨 HIPAA violations
🚨 Threats of self-harm
🚨 Workplace injury

Do NOT attempt to investigate these yourself. Contact HR Employee Relations immediately.`
    },

    // ============ COMMON MISTAKES ============
    {
      id: 'mistakes-overview',
      source: 'leader-guide',
      tags: ['mistakes', 'pitfalls', 'avoid', 'common errors', 'best practices'],
      title: 'Common Leader Mistakes to Avoid',
      content: `Common Leader Mistakes in Employee Relations:

1. WAITING TOO LONG
   - Address issues when they're small
   - Delayed action makes problems bigger
   - Employees deserve timely feedback

2. OVER-COACHING WHEN FORMAL ACTION IS NEEDED
   - Multiple coaching conversations without improvement = time for ABP
   - Don't keep having the same conversation
   - Know when to escalate

3. ACTING INCONSISTENTLY
   - Apply same standards to all team members
   - Document why situations are different if they are
   - Inconsistency creates legal risk

4. BLAMING HR
   - Never say "HR told me to do this"
   - Own your decisions as a leader
   - HR advises, you decide

5. POOR DOCUMENTATION
   - Document conversations when they happen
   - Be factual, not emotional
   - Include what was agreed and next steps

6. GIVING FALSE ASSURANCES
   - Don't promise outcomes you can't control
   - "I'm sure it will be fine" is not appropriate
   - Be honest about uncertainty

7. BREAKING CONFIDENTIALITY
   - Don't discuss employee issues with other employees
   - Keep personnel matters private
   - Even venting to peers is inappropriate

8. UNDER-DOCUMENTING OR OVER-DOCUMENTING
   - Document significant conversations
   - Don't document every interaction
   - Focus on performance-related discussions`
    },

    // ============ DOCUMENTATION ============
    {
      id: 'documentation-best-practices',
      source: 'leader-guide',
      tags: ['documentation', 'notes', 'records', 'best practices', 'writing'],
      title: 'Documentation Best Practices',
      content: `Documentation Best Practices for Leaders:

WHAT TO DOCUMENT:
- Performance conversations (coaching, feedback, ABP)
- Agreements made with employees
- Incidents or concerns
- Pattern of behavior over time
- Employee explanations or responses

HOW TO DOCUMENT:
- Be factual and objective
- Include dates, times, specific behaviors
- Document the same day if possible
- Note what was discussed and agreed
- Include next steps and follow-up timeline

WHAT TO AVOID:
- Emotional language or opinions
- Medical diagnoses or speculation
- Protected health information (PHI)
- Assumptions about intent
- Comparisons to other employees
- Hearsay or rumors

EXAMPLE FORMAT:
"On [date], I met with [employee] to discuss [topic]. I shared my observation that [specific behavior]. [Employee] explained that [their response]. We agreed that [next steps]. I will follow up on [date]."`
    },

    // ============ TERMINATION ============
    {
      id: 'termination-overview',
      source: 'leader-guide',
      tags: ['termination', 'involuntary', 'separation', 'firing', 'ending employment'],
      title: 'Supporting Involuntary Terminations',
      content: `Best Practices for Involuntary Terminations:

BEFORE THE MEETING:
- Partner with HR - never terminate without HR involvement
- Have documentation ready
- Plan logistics (IT access, badge, equipment)
- Schedule private location
- Have a witness present (usually HR)

DURING THE MEETING:
- Be direct but compassionate
- State the decision clearly at the start
- Don't debate or relitigate past issues
- Keep it brief (5-10 minutes)
- Allow employee to ask questions
- Provide information about final pay, benefits, etc.

TONE AND APPROACH:
- Professional and respectful
- Don't apologize for the decision
- Don't offer false hope
- Acknowledge this is difficult

AFTER THE MEETING:
- Collect badge, keys, equipment
- Ensure IT access is revoked
- Escort to collect personal belongings if needed
- Communicate with team appropriately`
    },
    {
      id: 'termination-team-communication',
      source: 'leader-guide',
      tags: ['termination', 'team', 'communication', 'after', 'message'],
      title: 'Communicating with Team After Termination',
      content: `Communicating with Team After a Termination:

WHAT TO SAY:
- "[Employee] is no longer with Denver Health."
- "I know this may raise questions. I'm not able to discuss details."
- "Here's how we'll handle the workload in the interim..."
- "If you have concerns, my door is open."

WHAT NOT TO SAY:
- Details about why they were terminated
- Criticism of the former employee
- Speculation about what happened
- Comments that could be seen as disparaging

KEY POINTS:
- Keep it brief and factual
- Focus on operational continuity
- Address workload concerns
- Be available for individual conversations
- Don't let rumors fill the void - communicate promptly

TIMING:
- Communicate same day if possible
- Don't let employees hear through gossip
- Brief meeting or email depending on team size`
    },

    // ============ POST-ACTION FOLLOW-THROUGH ============
    {
      id: 'post-action-followup',
      source: 'leader-guide',
      tags: ['follow-up', 'after', 'post-action', 'abp', 'pip', 'investigation'],
      title: 'Post-Action Follow-Through',
      content: `What to Do After ABPs, PIPs, Investigations, or Terminations:

AFTER ABP OR PIP:
- Schedule regular check-ins
- Recognize improvement when it occurs
- Document ongoing performance
- Be consistent in expectations
- Follow through on consequences if improvement doesn't happen

AFTER INVESTIGATIONS:
- Welcome employee back professionally (if unsubstantiated)
- Don't treat them differently
- Monitor for retaliation from others
- Address any team dynamics issues

AFTER TERMINATIONS:
- Redistribute workload fairly
- Address team concerns individually
- Reinforce expectations with remaining team
- Don't over-explain or apologize
- Focus on moving forward

GENERAL PRINCIPLES:
- Maintain consistency
- Watch for retaliation
- Support team morale
- Document ongoing performance
- Follow up on any commitments made`
    },

    // ============ KEY TERMS ============
    {
      id: 'terminology',
      source: 'leader-guide',
      tags: ['terminology', 'definitions', 'acronyms', 'vocabulary'],
      title: 'Key Terms and Definitions',
      content: `Denver Health Key Terms:

DHHA = Denver Health and Hospital Authority
ER = Employee Relations
HRBP = Human Resources Business Partner
ABP = Accountability Based Performance (disciplinary process)
PIP = Performance Improvement Plan
SMART Goals = Specific, Measurable, Attainable, Relevant, Time-Based
LOA = Leave of Absence
Administrative Leave = Unpaid time away during investigation
ValuesLine = Anonymous reporting system for policy violations
PHI = Protected Health Information
LEAD = Learn, Engage, Achieve, Develop (performance management)

PREFERRED LANGUAGE:
- "Leader" (not supervisor or manager)
- "Team Member" / "Staff" / "Employee" (not worker)
- "Coaching conversation" (not counseling)
- "Accountability" (not discipline)`
    }
  ]
};

// Simple search function - finds relevant chunks based on keywords
function searchKnowledge(query, maxResults = 5) {
  const queryLower = query.toLowerCase();
  const queryWords = queryLower.split(/\s+/).filter(w => w.length > 2);
  
  const scored = KNOWLEDGE_BASE.chunks.map(chunk => {
    let score = 0;
    
    // Check tags
    chunk.tags.forEach(tag => {
      if (queryLower.includes(tag)) score += 3;
      queryWords.forEach(word => {
        if (tag.includes(word)) score += 2;
      });
    });
    
    // Check title
    const titleLower = chunk.title.toLowerCase();
    queryWords.forEach(word => {
      if (titleLower.includes(word)) score += 2;
    });
    
    // Check content
    const contentLower = chunk.content.toLowerCase();
    queryWords.forEach(word => {
      if (contentLower.includes(word)) score += 1;
    });
    
    return { ...chunk, score };
  });
  
  return scored
    .filter(c => c.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, maxResults);
}

// Build context from relevant chunks
function buildContext(query) {
  const relevantChunks = searchKnowledge(query, 8);
  
  if (relevantChunks.length === 0) {
    return '';
  }
  
  let context = '\n\n## RELEVANT DENVER HEALTH RESOURCES:\n\n';
  
  relevantChunks.forEach(chunk => {
    context += `### ${chunk.title}\n${chunk.content}\n\n`;
  });
  
  return context;
}

module.exports = { KNOWLEDGE_BASE, searchKnowledge, buildContext };
