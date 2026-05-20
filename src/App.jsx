import './App.css'

const imagePath = (name) => `/images/${name}`

function DataTable({ columns, rows }) {
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>{columns.map((column) => <th key={column}>{column}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={index}>{row.map((cell, cellIndex) => <td key={cellIndex}>{cell}</td>)}</tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function Figure({ src, caption, dark = false }) {
  return (
    <figure className={`figure-card ${dark ? 'figure-card-dark' : ''}`}>
      <img src={imagePath(src)} alt={caption} />
      <figcaption>{caption}</figcaption>
    </figure>
  )
}

function FigureGrid({ figures, columns = 2 }) {
  return (
    <div className={`figure-grid figure-grid-${columns}`}>
      {figures.map((figure) => (
        <Figure key={figure.src} {...figure} />
      ))}
    </div>
  )
}

function Section({ id, number, title, eyebrow, children, dark = false }) {
  return (
    <section id={id} className={`doc-section ${dark ? 'section-dark' : ''}`}>
      <div className="section-header">
        <p className="section-eyebrow">{number ? `${number}. ` : ''}{eyebrow}</p>
        <h2>{title}</h2>
      </div>
      <div className="section-body">{children}</div>
    </section>
  )
}

function App() {
  const productRows = [
    ['Product identity', 'Roster & Salary Cap Simulator under the larger Signal Sports vision', 'Keeps the first product focused while leaving room for a future sports technology ecosystem.'],
    ['Main interaction', 'Users select a workspace, review a team, build scenarios, and interpret outcomes', 'Creates a workflow, not just a single-screen calculator.'],
    ['Primary promise', 'Make NBA cap strategy more understandable, visual, and interactive', 'Solves a real learning and usability gap for fans and emerging analysts.'],
    ['Prototype method', 'Figma and Figma Make were used to rapidly explore interface structure and feature ideas', 'AI accelerated iteration, but human design judgment shaped the final direction.'],
  ]

  const painPointRows = [
    ['Cap rules feel abstract', 'Users see numbers but do not know what actions are possible', 'Use dashboards, warnings, and explanation panels to connect data to decisions.'],
    ['Trade ideas lack context', 'A user may not know whether salary, roster, or draft restrictions block a move', 'Place trade construction inside a broader team workspace with CBA-aware feedback.'],
    ['Data is scattered', 'Users move across salary sites, articles, spreadsheets, and social media', 'Centralize roster, salary, trade, draft, and free agency workflows.'],
    ['Learning curve is high', 'Beginners may quit before understanding the logic', 'Use plain-language cues, tooltips, cards, and visual hierarchy.'],
    ['Long-term effects are hidden', 'A move may help now but damage future flexibility', 'Add financial planning, dead money, projections, and draft-pick timelines.'],
  ]

  const audienceRows = [
    ['NBA fan', 'Understand trades, cap status, and team-building consequences without reading dense rule breakdowns', 'Dashboard summaries, trade validation, cap heatmap, and plain-language warnings.'],
    ['Sports business student', 'Learn how contracts, luxury tax, draft assets, and roster construction interact', 'Structured screens that connect financial planning to basketball outcomes.'],
    ['Content creator', 'Explain transactions with clear visuals and quick scenario summaries', 'Share modal, trade summaries, dashboard views, and visual comparison screens.'],
    ['Aspiring analyst', 'Practice strategic thinking and build portfolio-ready sports analytics work', 'Analytics pages, roster comparisons, free agent evaluations, and AI-generated starting points.'],
    ['Potential team/partner user', 'Collaborate on scenarios and organize roster concepts', 'Workspaces, access controls, saved projects, and scenario-sharing workflows.'],
  ]

  const workspaceRows = [
    ['Recent workspaces', 'Users see named team projects such as Lakers Front Office or My Championship Build', 'Saved scenarios, version history, and team/project folders.'],
    ['Create new workspace', 'Users can start a fresh setup', 'Guided onboarding by team, season, and analysis goal.'],
    ['Team context', 'Workspace connects analysis to a selected franchise', 'Team-specific rules, colors, roster data, and saved assumptions.'],
    ['Share access', 'Users can invite people and assign viewer/editor roles', 'Collaboration model for creators, classroom groups, or partner review.'],
  ]

  const journeyRows = [
    ['Enter and organize', 'Where should I start and what project am I working on?', 'Login, workspace selection, create workspace.'],
    ['Understand current state', 'What is the team salary, roster size, win projection, and cap status?', 'Dashboard and cap heatmap.'],
    ['Review roster data', 'Who is on the roster, what do they make, and how do they contribute?', 'Rosters and player lists.'],
    ['Build moves', 'What happens if I trade players or picks?', 'Trade Machine and Trade Hub.'],
    ['Evaluate performance', 'How strong is the team compared with another team?', 'Analytics, team strengths, salary distribution, player impact.'],
    ['Plan future options', 'How do contracts, dead money, picks, prospects, and injuries affect flexibility?', 'Financial Planning, Draft War Room, Draft What-If, Injury Stress Test.'],
    ['Share or collaborate', 'How do I present this scenario to someone else?', 'Share modal and access controls.'],
  ]

  const aiWorkflowRows = [
    ['Rapid screen generation', 'Creating first-pass dashboards, lists, modals, and feature screens quickly', 'Deciding whether the screen supported the actual user journey.'],
    ['Layout exploration', 'Testing different card structures, navigation patterns, and data surfaces', 'Cleaning hierarchy, spacing, readability, and consistency.'],
    ['Feature ideation', 'Suggesting modules such as AI alerts, trade ideas, and planning tools', 'Separating MVP features from future concepts.'],
    ['Prompt iteration', 'Allowing fast retries when a screen was not working', 'Recognizing when the AI misunderstood the prompt or reversed the intended direction.'],
    ['Product refinement', 'Helping visualize a more complete app ecosystem', 'Connecting individual screens into a professional, coherent product story.'],
  ]

  const designRows = [
    ['Dark header and nav', 'Black/navy surfaces with lime active indicators', 'Creates a sports-tech identity and clear navigation state.'],
    ['Lime accent', 'Primary buttons, active tabs, positive actions, key highlights', 'Builds brand recognition and makes important actions visible.'],
    ['Card-based layout', 'Dashboard metrics, player rows, alerts, pick cards, modals', 'Groups dense information into readable decision units.'],
    ['Status colors', 'Green for available/success, red for restriction/risk, yellow for caution', 'Helps users quickly interpret cap and roster states.'],
    ['Light analysis areas', 'White surfaces for rosters, charts, planning, and free agents', 'Improves readability for long lists and complex charts.'],
  ]

  const dataRows = [
    ['Team', 'team_id, name, abbreviation, colors, conference, cap status', 'Supports team selection, branding, dashboard summaries, and comparisons.'],
    ['Player', 'player_id, name, age, position, rating, stats, team_id', 'Supports rosters, trade assets, free agent pool, and analytics.'],
    ['Contract', 'player_id, season, salary, years remaining, option type, guarantee status', 'Supports salary totals, future planning, trade matching, and signing decisions.'],
    ['Draft pick', 'team_id, year, round, protection, availability, restrictions', 'Supports Trade Machine, Draft War Room, and pick timeline logic.'],
    ['Scenario', 'scenario_id, workspace_id, teams, players, picks, result, notes', 'Supports saved trades, sharing, comparison, and collaboration.'],
    ['User/workspace', 'user_id, workspace_id, role, permissions, preferences', 'Supports accounts, saved work, access control, and team projects.'],
    ['Rule set', 'season, cap limit, tax line, apron thresholds, trade rules', 'Supports transparent and updateable validation logic.'],
  ]

  const logicRows = [
    ['Cap summary', 'Sum salaries and compare against cap/tax/apron thresholds', 'Add cap holds, exceptions, minimum roster charges, and option scenarios.'],
    ['Trade validation', 'Check basic salary movement and roster constraints', 'Add full CBA logic by team status, aggregation, hard-cap triggers, and exceptions.'],
    ['Draft pick status', 'Show available, protected, frozen, or blocked picks', 'Add pick-protection logic, Stepien Rule, and apron-driven restrictions.'],
    ['Free agent signing', 'Estimate cap impact of signing a player', 'Add market value projections, sign-and-trade logic, and roster fit scoring.'],
    ['AI explanation', 'Summarize suggestions and explain outcomes', 'Connect to deterministic rules engine and source-labeled assumptions.'],
  ]

  const techRows = [
    ['React / Next.js', 'Build the interactive app interface, routing, dashboard pages, trade flows, and modals', 'A working browser-based prototype with reusable components.'],
    ['TypeScript', 'Define player, team, contract, scenario, and rule data structures more safely', 'Fewer logic errors as the app grows.'],
    ['SQL / PostgreSQL', 'Store relational data for teams, players, contracts, draft picks, users, and scenarios', 'A scalable database foundation.'],
    ['AWS / cloud computing', 'Host the app, manage authentication, store data, and deploy backend services', 'A deployable product architecture beyond local prototype files.'],
    ['API development', 'Serve data to the front end and process scenario requests', 'Dynamic app behavior instead of static screens.'],
    ['Rules engine', 'Calculate cap status, trade validation, pick restrictions, and warnings', 'Trustworthy outputs that AI can explain but not replace.'],
    ['AI integration', 'Generate trade ideas, summarize rule logic, and support user education', 'AI assistance connected to structured constraints.'],
  ]

  const evaluationRows = [
    ['Task-based usability test', 'Whether users can complete the core workflow', 'Select a workspace, open the Lakers dashboard, and start a trade with Golden State.'],
    ['Comprehension check', 'Whether users understand the result', 'Explain why the trade is valid, risky, or blocked.'],
    ['First-click test', 'Whether navigation labels are clear', 'Where would you click to review future picks or cap impact?'],
    ['Accessibility review', 'Whether the interface supports different users', 'Check contrast, keyboard navigation, labels, and non-color warning cues.'],
    ['Think-aloud interview', 'Where users feel confident or confused', 'Ask users to narrate what they think each dashboard card means.'],
  ]

  const challengeRows = [
    ['CBA complexity', 'The app may oversimplify rules or produce misleading outputs', 'Build modular rule logic, start with MVP cases, and label rule-set assumptions.'],
    ['Data accuracy', 'Outdated salaries or rosters reduce trust', 'Use verified sources, update workflows, and visible last-updated notes.'],
    ['AI reliability', 'AI may generate attractive but invalid trades or explanations', 'Use AI for suggestions/explanations, but validate with deterministic logic.'],
    ['Scope creep', 'Too many features can delay a working product', 'Separate MVP, V1.5, and future ecosystem features.'],
    ['Interface density', 'Charts and tables may overwhelm users', 'Use hierarchy, progressive disclosure, tooltips, and summary cards.'],
  ]

  const roadmapRows = [
    ['Phase 0: Prototype refinement', 'Clean Figma flows, define components, organize screens, document feature priority', 'A clear product blueprint and presentation-ready prototype.'],
    ['Phase 1: Frontend MVP', 'Build login/workspace shell, dashboard, roster lists, and Trade Machine with sample data', 'A working web demo that proves the core experience.'],
    ['Phase 2: Data and rules engine', 'Add database schema, APIs, cap thresholds, roster data, trade validation, and scenario storage', 'A functional app with repeatable logic.'],
    ['Phase 3: Analysis expansion', 'Add analytics, salary projections, free agency, draft-pick status, and injury stress tests', 'A stronger decision-support platform.'],
    ['Phase 4: AI assistance', 'Add AI trade ideas, CBA explanations, market alerts, and scouting summaries tied to rules/data', 'AI-supported guidance with transparent assumptions.'],
    ['Phase 5: Collaboration and partners', 'Add sharing, roles, workspaces, exportable reports, and presentation views', 'A product that can support creators, classes, teams, and partners.'],
    ['Long-term Signal Sports suite', 'Expand to other sports, immersive visuals, broadcast tools, scouting, and simulation products', 'CapLab becomes the first product in a broader sports technology ecosystem.'],
  ]

  const appendixRows = [
    ['image01', 'Login and product promise', 'Product summary or concept section.'],
    ['image02-image03', 'Workspace selection and saved projects', 'Product architecture and user journey.'],
    ['image04-image05', 'Dashboard, cap heatmap, active sandbox, roster efficiency, AI market alerts', 'Dashboard and cap health section.'],
    ['image06-image08', 'Future salary projections, roster comparison, player rows, two-way contracts', 'Roster and player data section.'],
    ['image09-image10', 'Trade Machine, Trade Hub, draft picks, execute/clear actions, CBA SuperBrain', 'Trade machine and scenario building.'],
    ['image11-image13', 'Team analytics, strengths, salary distribution, player impact', 'Analytics and projections.'],
    ['image14', 'Financial planning and dead money', 'Long-term risk and planning.'],
    ['image15-image16', 'Draft What-If and Injury Stress Test', 'Future assets and scenario planning.'],
    ['image17', 'Free Agent Pool', 'Free agents and signing decisions.'],
    ['image18-image19', 'Draft War Room, pick timeline, CBA status, AI scouting stream', 'Draft asset strategy.'],
    ['image20', 'AI Trade Analyzer empty state', 'AI-assisted trade generation.'],
    ['image21', 'Share modal and access controls', 'Collaboration and sharing.'],
  ]

  const allFigures = [
    { src: 'image01_login_product_promise.png', caption: 'image01.png' },
    { src: 'image02_workspace_selection.png', caption: 'image02.png' },
    { src: 'image03_workspace_list.png', caption: 'image03.png' },
    { src: 'image04_main_dashboard.png', caption: 'image04.png' },
    { src: 'image05_lower_dashboard.png', caption: 'image05.png' },
    { src: 'image06_future_salary_roster_comparison.png', caption: 'image06.png' },
    { src: 'image07_roster_comparison_high_salary.png', caption: 'image07.png' },
    { src: 'image08_roster_depth_two_way.png', caption: 'image08.png' },
    { src: 'image09_trade_machine_hub.png', caption: 'image09.png' },
    { src: 'image10_trade_machine_draft_picks.png', caption: 'image10.png' },
    { src: 'image11_team_analytics.png', caption: 'image11.png' },
    { src: 'image12_strengths_salary_distribution.png', caption: 'image12.png' },
    { src: 'image13_salary_distribution_player_impact.png', caption: 'image13.png' },
    { src: 'image14_financial_planning_dead_money.png', caption: 'image14.png' },
    { src: 'image15_draft_what_if_machine.png', caption: 'image15.png' },
    { src: 'image16_injury_stress_test.png', caption: 'image16.png' },
    { src: 'image17_free_agent_pool.png', caption: 'image17.png' },
    { src: 'image18_draft_war_room.png', caption: 'image18.png' },
    { src: 'image19_draft_war_room_ai_scouting.png', caption: 'image19.png' },
    { src: 'image20_ai_trade_analyzer.png', caption: 'image20.png' },
    { src: 'image21_share_modal.png', caption: 'image21.png' },
  ]

  return (
    <div className="caplab-page">
      <header className="hero-section" id="top">
        <div className="hero-copy">
          <p className="eyebrow">Signal Sports: CapLab</p>
          <h1>Product Design and Build Process</h1>
          <p className="hero-subtitle">An NBA roster strategy workspace for salary cap analysis, trade construction, draft planning, free team decisions, and AI-assisted front-office thinking.</p>
          <div className="hero-stats">
            <div><span>Product category</span><strong>Sports technology web app</strong></div>
            <div><span>Current stage</span><strong>Figma prototype and full-stack planning</strong></div>
            <div><span>Core value</span><strong>Turn roster and cap complexity into guided decisions</strong></div>
          </div>
          <div className="hero-actions">
            <a
              href="https://float-glaze-19368322.figma.site/"
              target="_blank"
              rel="noopener noreferrer"
              className="prototype-button"
            >
              View Interactive Prototype
            </a>
          </div>
        </div>
        <div className="hero-image-wrap">
          <img src={imagePath('hero_dashboard_cover.png')} alt="Signal Sports CapLab dashboard preview" />
        </div>
      </header>

      <div className="content-layout">
        <aside className="toc-card">
          <h3>Table of Contents</h3>
          <a href="#product-summary">1. Product Summary</a>
          <a href="#why-caplab-exists">2. Why CapLab Exists</a>
          <a href="#vision-positioning">3. Product Vision and Positioning</a>
          <a href="#concept-prototype">4. From Concept to Product Prototype</a>
          <a href="#audience-value">5. Audience, Use Cases, and Product Value</a>
          <a href="#workspace-first">6. Product Architecture</a>
          <a href="#guided-journey">7. Guided User Journey</a>
          <a href="#dashboard-cap-health">8. Dashboard and Cap Health</a>
          <a href="#roster-player-data">9. Roster and Player Data</a>
          <a href="#trade-machine">10. Trade Machine</a>
          <a href="#analytics-projections">11. Analytics and Projections</a>
          <a href="#financial-planning">12. Financial Planning</a>
          <a href="#draft-war-room">13. Draft War Room</a>
          <a href="#free-agents">14. Free Agents</a>
          <a href="#ai-analyzer">15. AI Trade Analyzer</a>
          <a href="#collaboration">16. Collaboration</a>
          <a href="#figma-make">17. Figma Make</a>
          <a href="#visual-design">18. Visual Design</a>
          <a href="#information-architecture">19. Information Architecture</a>
          <a href="#data-logic">20. Data and Logic</a>
          <a href="#technical-plan">21. Technical Plan</a>
          <a href="#accessibility-evaluation">22. Accessibility</a>
          <a href="#challenges">23. Challenges</a>
          <a href="#roadmap">24. Roadmap</a>
          <a href="#professional-positioning">25. Positioning</a>
          <a href="#appendix">Appendix</a>
        </aside>

        <main className="article-content">
          <Section id="product-summary" number="1" eyebrow="Product Summary" title="CapLab turns roster and cap complexity into guided decisions.">
            <p>Signal Sports: CapLab is an NBA roster strategy workspace designed to help users understand and test the financial side of team-building. The product brings salary cap analysis, roster review, trade construction, future planning, draft assets, free agency, and AI-assisted insights into one connected experience. Instead of treating salary cap data as a static table, CapLab turns it into an interactive decision environment where a user can move from a team overview to a trade idea, then into the financial and roster consequences of that move.</p>
            <p>CapLab moves beyond the idea of a simple trade checker. It now behaves more like a front-office command center. A user can enter through a workspace system, select a team project, review cap health, compare rosters, inspect future salary commitments, test draft outcomes, evaluate free agents, and share scenarios with collaborators. This structure makes the app useful for different audiences: fans trying to understand roster rumors, students learning sports business, content creators explaining transactions, and aspiring analysts building a portfolio of sports strategy work.</p>
            <p>The central product idea is simple: sports analytics should not stop at showing numbers. It should help users understand what the numbers mean and what decisions they make possible. CapLab is built around that idea. The interface is designed to explain the why behind each result, not only the result itself. When a team is over the luxury tax, near an apron, short on depth, or limited by draft-pick restrictions, the app should make that situation visible in a way that feels clear, strategic, and actionable.</p>
            <div className="pull-quote">CapLab is an NBA decision-support workspace that connects roster construction, salary cap strategy, trade simulation, and AI-guided explanation.</div>
            <div className="image-showcase">
              <img
                src="/images/hero_dashboard_cover.png"
                alt="Signal Sports CapLab dashboard preview"
              />
              <p className="image-caption">
                CapLab dashboard preview showing roster strategy, cap health, and decision-support tools.
              </p>
            </div>
            <DataTable columns={['Product dimension', 'Current direction', 'Why it matters']} rows={productRows} />
          </Section>

          <Section id="why-caplab-exists" number="2" eyebrow="Why CapLab Exists" title="Cap strategy needs context, not just numbers.">
            <p>NBA roster decisions are usually discussed in public as basketball questions: Which player is better? Who fits the team? Does the move improve championship odds? Those questions matter, but they are only part of the real decision. Professional roster building also depends on salaries, contract years, roster spots, cap thresholds, luxury tax exposure, draft-pick restrictions, trade matching, dead money, and long-term flexibility. A trade can look great in a social media conversation and still fail because the money, rules, or future assets do not work.</p>
            <p>The problem is not that salary cap information does not exist. The problem is that it is often difficult to use. Contract databases, rule explanations, and trade machines provide important information, but users often have to jump between different sources and interpret the logic themselves. Many tools assume the user already understands the cap language. CapLab is designed for the moment before expertise — the moment where a user is interested enough to learn but needs the interface to guide them.</p>
            <p>CapLab addresses that gap by presenting cap strategy as a layered experience. The first layer gives the user the major signals: team salary, projected wins, roster size, cap status, cap heatmap, and active scenarios. The second layer lets the user explore rosters, player salaries, analytics, and projections. The third layer supports actual decision-making through trade construction, draft planning, free agency decisions, and AI-assisted recommendations. This layered structure is important because it prevents the product from overwhelming beginners while still giving serious users enough depth to keep exploring.</p>
            <DataTable columns={['User pain point', 'What happens without CapLab', 'CapLab response']} rows={painPointRows} />
          </Section>

          <Section id="vision-positioning" number="3" eyebrow="Product Vision and Positioning" title="A serious analytics tool with a strategy-game rhythm.">
            <p>CapLab is positioned between a sports analytics dashboard, a trade machine, and a game-like strategy workspace. The product should feel serious enough for analytical thinking but approachable enough for users who are still learning the business side of basketball. This is why the interface uses both professional data patterns and energetic sports interface cues. It should look like a tool a front-office intern, sports business student, content creator, or fan analyst could actually use to explore roster strategy.</p>
            <p>The long-term vision is for CapLab to become the first focused application within the broader Signal Sports ecosystem. That does not mean the product should try to become everything immediately. The strongest path is to make CapLab excellent at one core promise: helping users understand roster and salary cap decisions. Once that foundation is stable, Signal Sports can expand into additional tools such as scouting dashboards, broadcast graphics, AR/VR visualizations, player-value models, and other league-specific roster strategy products.</p>
            <p>For executives or partners, the value is the product category: CapLab sits in the growing space between sports data, interactive media, and decision-support software. For hiring managers, the value is the process: the project demonstrates product thinking, interface design, AI-assisted prototyping, and a clear plan for technical implementation. For users, the value is practical: it makes difficult NBA decisions easier to understand and test.</p>
          </Section>

          <Section id="concept-prototype" number="4" eyebrow="From Concept to Product Prototype" title="The prototype evolved from a trade concept into a complete product system.">
            <p>The current product direction clarifies the product story. Earlier versions focused heavily on salary cap dashboards and trade simulation. The app feels more complete because it introduces a full product system: login, workspaces, dashboards, rosters, analytics, financial planning, free agents, draft planning, AI trade ideas, and collaboration. This makes CapLab feel less like a screen concept and more like a professional web application with repeatable workflows.</p>
            <p>The entry screen frames the product around mastery: users are invited to manage salary cap strategy, simulate trades, evaluate contracts, and use real-time analytics. The workspace system adds an important product layer because it suggests that users are not just visiting the app once. They are managing projects, saving scenarios, and returning to different team contexts. This is the type of structure that would matter if CapLab were used by students, analysts, creators, or partners who need organized workspaces rather than isolated experiments.</p>
            <p>The app also clarifies the product navigation. The top-level tabs now separate the major modes of work: Dashboard, Trade Machine, Rosters, Analytics, Financial Planning, Free Agents, Draft War Room, and AI Trade Analyzer. This navigation pattern tells the user that CapLab supports the full roster-building cycle: understand the current team, analyze options, construct trades, plan future salary, evaluate draft assets, and use AI to generate or explain ideas.</p>
            <FigureGrid columns={2} figures={[
              { src: 'image01_login_product_promise.png', caption: 'Figure 1. Entry screen positioning CapLab as a salary cap strategy product.' },
              { src: 'image02_workspace_selection.png', caption: 'Figure 2. Workspace selection introduces saved team projects and repeatable analysis contexts.' },
              { src: 'image03_workspace_list.png', caption: 'Figure 3. Workspace list supports returning users and project organization.' },
              { src: 'image04_main_dashboard.png', caption: 'Figure 4. Main dashboard establishes the command-center direction of the app.' },
            ]} />
          </Section>

          <Section id="audience-value" number="5" eyebrow="Audience, Use Cases, and Product Value" title="CapLab supports fans, students, creators, analysts, and potential partners.">
            <p>CapLab is designed for a range of users who care about NBA roster decisions but do not all need the same level of complexity. The interface therefore needs to work on two levels at once. It must be simple enough for a fan to understand why a trade works or fails, but detailed enough for a sports business student, content creator, or aspiring analyst to explore deeper financial and strategic consequences.</p>
            <p>The product is most valuable when users have a specific decision to test. For example, a user might ask whether the Lakers can afford a free agent, whether a Warriors trade creates cap relief, whether a future first-round pick can be moved, or whether a prospect would change a depth chart. CapLab gives those questions a place to live. Instead of asking a question in isolation, the user can connect that question to roster depth, salary distribution, future obligations, trade restrictions, and shareable outputs.</p>
            <DataTable columns={['Audience', 'Need', 'CapLab value']} rows={audienceRows} />
          </Section>

          <Section id="workspace-first" number="6" eyebrow="Product Architecture: Workspace First" title="A workspace gives every roster analysis a home.">
            <p>One of the most important shifts in the product design is the move toward a workspace-first architecture. A workspace gives each analysis session a home. Instead of forcing users to restart every time, the app can support saved team builds, scenario history, collaboration, and different project contexts. For example, a user might have one workspace for a Lakers front-office simulation, another for a Warriors championship build, and another for comparing trade ideas around the Celtics.</p>
            <p>This structure also makes CapLab more scalable as a product. Workspaces can eventually support user roles, permissions, saved scenarios, version history, shared links, and notes. That matters because the product is not only about looking up information. It is about building and refining decisions. In a professional environment, the ability to return to a scenario, invite collaborators, and control access is part of the product value.</p>
            <DataTable columns={['Workspace element', 'Current prototype behavior', 'Future product opportunity']} rows={workspaceRows} />
          </Section>

          <Section id="guided-journey" number="7" eyebrow="Guided User Journey" title="The product follows a natural front-office rhythm.">
            <p>The main user journey follows a natural front-office rhythm: enter the product, choose a workspace, review the team, explore the roster, test moves, evaluate consequences, and share or save the result. This journey is stronger than a one-screen simulator because it mirrors how decisions actually develop. A user rarely starts with a final answer. They start with a question, compare options, revise assumptions, and then explain the decision to someone else.</p>
            <p>CapLab supports this rhythm by giving each step a clear screen. The dashboard answers the question, “Where does this team stand right now?” The roster page answers, “Who is on the team, what do they cost, and how productive are they?” The trade machine answers, “Can this move be built?” The analytics page answers, “What does the team look like competitively?” The financial planning page answers, “What are the long-term consequences?” The draft and free agent tools answer, “What future paths are available?” The AI tools answer, “What ideas or explanations can help me think through this faster?”</p>
            <DataTable columns={['Journey step', 'User question', 'Key screens']} rows={journeyRows} />
          </Section>

          <Section id="dashboard-cap-health" number="8" eyebrow="Dashboard and Cap Health Experience" title="The dashboard turns cap status into a quick strategic snapshot.">
            <p>The dashboard is the first major analytical surface in the app. Its job is not to show every detail. Its job is to orient the user quickly. The top cards show the most important team signals: team salary, projected wins, roster size, and cap status. These four signals create an immediate snapshot of financial condition and competitive outlook. The user can see whether the team is expensive, whether the roster is full, whether the win projection is strong, and whether the cap status creates restrictions.</p>
            <p>The salary cap heatmap is one of the clearest design improvements because it turns thresholds into a visual scale. Instead of listing luxury tax, first apron, second apron, and current salary as disconnected numbers, the heatmap places them on a shared line. This makes the team’s financial position easier to understand at a glance. The active trade sandbox beside it makes the dashboard feel alive: users can see pending scenarios, successful trade ideas, failed trade ideas, and quick financial/win-impact signals.</p>
            <p>The lower dashboard continues the decision-support approach with win projection, roster efficiency, and AI market alerts. This connects money to performance. A team is not only judged by spending level; it is judged by value per dollar, projected wins, depth, and available market opportunities. That is important because CapLab is not trying to be only a salary tracker. It is trying to help users think about roster strategy.</p>
            <FigureGrid columns={1} figures={[
              { src: 'image04_main_dashboard.png', caption: 'Figure 5. Main dashboard with team salary, projected wins, roster size, luxury tax status, cap heatmap, and active trade sandbox.' },
              { src: 'image05_lower_dashboard.png', caption: 'Figure 6. Lower dashboard with win projection, roster efficiency, active trade scenarios, and AI market alerts.' },
            ]} />
          </Section>

          <Section id="roster-player-data" number="9" eyebrow="Roster and Player Data Experience" title="Roster views connect player identity, salary, performance, and contract length.">
            <p>The roster experience is designed to connect player identity, performance, salary, and contract length. In a traditional spreadsheet, these details can feel disconnected. CapLab presents them as player rows and cards so users can compare salaries, positions, ages, years remaining, box-score indicators, and efficiency measures without losing the team context.</p>
            <p>The roster comparison view is especially important because it allows users to compare two teams side by side. In the screenshots, the Lakers and Warriors are compared by total salary, cap space, tax status, roster count, and player list. This side-by-side structure makes trade thinking more practical. Before building a trade, the user can already see which contracts are large, which positions are deep, and which teams are more financially constrained.</p>
            <p>The design also separates standard contracts from two-way contracts. This is a small detail, but it communicates product maturity because roster rules are not only about star players. A complete roster tool needs to account for depth players, two-way contracts, minimum salaries, and back-end roster spots. These details help the product feel closer to an actual roster-management environment.</p>
            <FigureGrid columns={2} figures={[
              { src: 'image06_future_salary_roster_comparison.png', caption: 'Figure 7. Future salary and roster comparison view showing multi-year salary bars and team summaries.' },
              { src: 'image07_roster_comparison_high_salary.png', caption: 'Figure 8. Side-by-side roster list comparing high-salary player rows.' },
              { src: 'image08_roster_depth_two_way.png', caption: 'Figure 9. Roster continuation showing depth players and two-way contract separation.' },
            ]} />
          </Section>

          <Section id="trade-machine" number="10" eyebrow="Trade Machine and Scenario Building" title="The Trade Machine makes transaction logic visual and hands-on.">
            <p>The Trade Machine is the core interactive engine of CapLab. The product design makes this experience more physical and strategic by using a central Trade Hub with draggable players and picks. Instead of simply typing a trade or selecting dropdowns, users can visually move assets from each team into the hub. This gives the product a more game-like flow while still serving a serious analytical purpose.</p>
            <p>The trade interface is organized around three zones: one team on the left, the Trade Hub in the center, and the opposing team on the right. This layout keeps the exchange clear. Each team has player cards, salary values, stats, and draft assets. The center hub shows what each team gives, the outgoing salary, the trade summary, and action buttons such as Execute Trade and Clear Trade. This structure supports experimentation because users can revise a trade without leaving the screen.</p>
            <p>The addition of draft picks is a major upgrade. NBA trades often depend on future first-round and second-round picks, protections, and trade eligibility. By including draft assets in the trade flow, CapLab becomes more realistic. The app can eventually connect draft-pick restrictions, Stepien-rule logic, pick protections, and apron penalties into the validation process. This would make the product more useful than a basic player-for-player trade calculator.</p>
            <FigureGrid columns={1} figures={[
              { src: 'image09_trade_machine_hub.png', caption: 'Figure 10. Trade Machine interface with two teams, a central Trade Hub, draggable player assets, and live salary summary.' },
              { src: 'image10_trade_machine_draft_picks.png', caption: 'Figure 11. Trade Machine lower section showing draft picks, execute/clear actions, and the CBA SuperBrain assistant entry point.' },
            ]} />
          </Section>

          <Section id="analytics-projections" number="11" eyebrow="Analytics, Team Comparison, and Projections" title="Analytics expands CapLab from financial simulation into performance interpretation.">
            <p>The analytics section expands CapLab from financial simulation into performance interpretation. The current screens show team projections, projected records, win rate, league rank, team rating, offensive rating, defensive rating, and roster depth. These metrics help users see that roster construction is not only about making the money work. It is also about building a team that performs well.</p>
            <p>The comparison layout works well because it keeps two teams visible at the same time. When users compare the Lakers and Warriors, they can see differences in projected record, offensive strength, defensive strength, depth, salary distribution, and player impact. This supports a more informed decision process before a trade or signing. A move might create cap relief but damage depth; another move might improve offense but increase tax pressure. Analytics gives users another lens for making those trade-offs visible.</p>
            <p>The player impact cards also help connect individual players to team outcomes. A user can see estimated wins added by top players and compare how much value is concentrated in stars versus depth. This matters because NBA roster building often depends on balancing star power, supporting contracts, and bench production. CapLab uses these screens to make that balance easier to discuss.</p>
            <FigureGrid columns={2} figures={[
              { src: 'image11_team_analytics.png', caption: 'Figure 12. Team Analytics screen with projected records, rating bars, offensive/defensive ratings, and depth scores.' },
              { src: 'image12_strengths_salary_distribution.png', caption: 'Figure 13. Team strengths radar charts and salary distribution section.' },
              { src: 'image13_salary_distribution_player_impact.png', caption: 'Figure 14. Salary distribution comparison and player impact views.' },
            ]} />
          </Section>

          <Section id="financial-planning" number="12" eyebrow="Financial Planning, Dead Money, and Risk" title="Long-term planning shows how today’s decisions affect tomorrow’s flexibility.">
            <p>The financial planning screen gives CapLab a long-term strategy layer. Many roster tools focus on the current season, but NBA teams make decisions across multiple years. Dead money, waived contracts, player options, extensions, and future cap hits can shape what a team can do later. The product design introduces this logic through a Long-term Financial Planning page that highlights dead money and annual impact.</p>
            <p>The dead money section is valuable because it shows costs that remain even when a player is no longer on the roster. This is an important concept for users learning sports finance. A team can appear to have roster space but still carry financial consequences from past decisions. By naming this area the Dead Money Graveyard, the interface makes a complex topic memorable while still showing year-by-year dollar impacts.</p>
            <p>The annual dead money impact chart adds a planning layer by showing how costs decline over time. This helps users understand flexibility windows. If a team has major dead money in 2026 and 2027 but relief in 2028, that can affect whether it should chase a free agent now, save space for later, or package assets in a trade. This is the type of strategic view that makes CapLab feel like an executive planning tool rather than a basic roster list.</p>
            <FigureGrid columns={1} figures={[{ src: 'image14_financial_planning_dead_money.png', caption: 'Figure 15. Long-term Financial Planning screen showing dead money by player and annual impact over multiple seasons.' }]} />
          </Section>

          <Section id="draft-war-room" number="13" eyebrow="Draft War Room and Future Asset Strategy" title="The Draft War Room connects scouting, cap planning, and roster construction.">
            <p>The Draft War Room is one of the strongest additions in the product design because it expands CapLab from current roster management into future asset strategy. NBA front offices do not only manage today’s players. They manage prospects, pick positions, protections, trade availability, and long-term roster fit. By adding a draft environment, CapLab can support decisions that connect scouting, cap planning, and roster construction.</p>
            <p>The Draft What-If Machine gives users a way to evaluate prospects against the current roster. A user can look at top prospects, salary estimates, draft positions, and a depth chart preview. This helps answer a practical question: if the team drafts this player, where do they fit? The feature is especially useful because rookie-scale contracts can be valuable in cap management. Draft decisions are not only talent decisions; they are also financial decisions.</p>
            <p>The Draft War Room also includes a pick timeline and CBA status panel. This is important because draft picks are not always freely tradable. Some picks may be available, some may be protected, some may be frozen because of apron penalties, and some may be blocked by the Stepien Rule. By showing pick status directly in the interface, CapLab helps users understand why future assets matter and why not every pick can be moved in a trade.</p>
            <FigureGrid columns={2} figures={[
              { src: 'image15_draft_what_if_machine.png', caption: 'Figure 16. Draft What-If Machine with prospects and depth chart preview.' },
              { src: 'image16_injury_stress_test.png', caption: 'Figure 17. Injury Stress Test showing key player availability and projected win impact.' },
              { src: 'image18_draft_war_room.png', caption: 'Figure 18. Draft War Room with prospect big board and pick timeline status.' },
              { src: 'image19_draft_war_room_ai_scouting.png', caption: 'Figure 19. Draft War Room AI scouting stream with prospect and team-need insights.' },
            ]} />
          </Section>

          <Section id="free-agents" number="14" eyebrow="Free Agents, Market Alerts, and Signing Decisions" title="The Free Agent Pool turns market exploration into an action surface.">
            <p>The Free Agent Pool gives CapLab another major roster-building pathway. Not every team improvement comes from a trade. Teams also need to evaluate available players, expected salary, position, rating, roster need, and cap impact. The product designed free agent screen includes search, position filtering, expected yearly salary, player rating, and a sign action. This creates a clearer workflow for exploring signings.</p>
            <p>The sign button is important because it turns the screen from a list into an action surface. In a full build, signing a player should update the team salary, roster count, cap status, and future projection. It could also trigger warnings if a signing pushes the team into the tax, above an apron, or beyond roster limits. This is where CapLab can make roster-building decisions feel connected across screens.</p>
            <p>The dashboard’s AI Market Alerts add another layer by suggesting potential value opportunities. This could eventually become a powerful feature if it compares current value, market value, expected contract, team need, and cap fit. For the prototype, it communicates the product direction: AI is used to surface possibilities, while the user still evaluates and decides.</p>
            <FigureGrid columns={1} figures={[{ src: 'image17_free_agent_pool.png', caption: 'Figure 20. Free Agent Pool with search, position filter, expected salary, rating, and sign actions.' }]} />
          </Section>

          <Section id="ai-analyzer" number="15" eyebrow="AI Trade Analyzer and CBA SuperBrain" title="AI should explain and ideate, while structured logic validates.">
            <p>The app introduces two AI-facing concepts: the AI Trade Analyzer and the CBA SuperBrain. The AI Trade Analyzer is positioned as a way to generate trade ideas tailored to the user’s roster needs. In the empty state, the interface tells the user that the AI will prioritize trades involving their selected team. This is a good product decision because it narrows the AI task. Instead of asking AI to create random trades, the product frames it around a team context, roster needs, and available constraints.</p>
            <p>The CBA SuperBrain appears inside the trade and draft experience as an assistant for league rules and transaction guidance. In a future build, this assistant could help explain why a trade fails, summarize apron restrictions, identify salary-matching gaps, warn about pick restrictions, and suggest adjustments. The goal is not to replace rule accuracy with vague AI text. The better approach is to connect AI explanations to a structured rules engine. The rules engine should calculate the result; the AI layer should help explain the result in plain language.</p>
            <p>This distinction matters professionally. AI can be helpful for ideation, explanation, and workflow acceleration, but cap validation needs deterministic logic. If the app is going to earn trust, users must know when they are seeing a calculated result, an AI suggestion, or an educational explanation. CapLab should make that distinction visible in the interface.</p>
            <FigureGrid columns={1} figures={[{ src: 'image20_ai_trade_analyzer.png', caption: 'Figure 21. AI Trade Analyzer empty state prompting users to generate AI-powered trade ideas for the selected team.' }]} />
            <div className="pull-quote green">AI direction: use AI as an assistant for explanation and idea generation, while using structured data and rules-based logic for transaction validation.</div>
          </Section>

          <Section id="collaboration" number="16" eyebrow="Collaboration and Sharing" title="Sharing turns CapLab from a private calculator into a collaborative workspace.">
            <p>The sharing modal turns CapLab into a collaborative workspace rather than a private calculator. The screen allows users to share a Lakers vs. Warriors scenario, invite people by email, assign access levels, and restrict general access. This is a major product maturity signal. It shows that the app is designed for scenarios that may be reviewed by classmates, collaborators, content teams, or potential partners.</p>
            <p>Collaboration is especially valuable for the audiences CapLab could serve. A content creator may want to share a trade scenario with an editor. A student team may want to collaborate on a sports analytics project. An aspiring analyst may want to send a polished scenario to a mentor. A partner organization may want controlled access to a saved team build. The permission model — viewer, editor, restricted access — creates a foundation for those workflows.</p>
            <FigureGrid columns={1} figures={[{ src: 'image21_share_modal.png', caption: 'Figure 22. Share and access-control modal for a Lakers vs. Warriors scenario, including invite, role, and restricted-access settings.' }]} />
          </Section>

          <Section id="figma-make" number="17" eyebrow="AI-Assisted Prototyping with Figma Make" title="Figma Make accelerated exploration, but the product still needed human direction.">
            <p>A major part of the design process was using AI through Figma Make to accelerate early prototyping. AI was helpful for moving quickly from an idea to a visible interface. It made it easier to test layout directions, generate possible screens, and explore how a salary cap product might look as a web app. This was especially useful because CapLab has many moving parts: dashboards, trade flows, roster lists, financial planning, AI tools, and collaboration screens.</p>
            <p>However, AI was not perfect, and that became part of the process. Some prompts produced results that misunderstood the intended interaction. At times, the AI emphasized the wrong feature, changed the visual hierarchy, ignored constraints, or did the opposite of what was requested. For example, a prompt asking for a cleaner or more structured layout might generate a screen that felt more crowded. A prompt asking for a specific workflow might create a visually interesting page that did not actually support the user’s task. These moments showed that AI can accelerate production, but it cannot replace product judgment.</p>
            <p>My role as the designer became editing, directing, and correcting. Each AI-generated result had to be evaluated against the product goal: does this screen help the user understand roster and cap strategy? Does the layout make the decision clearer? Does the navigation make sense? Does the feature belong in the MVP or the future roadmap? That process turned Figma Make from a shortcut into a collaborator that required supervision. AI helped generate possibilities; the final design direction came from choosing, revising, and organizing those possibilities into a coherent product.</p>
            <DataTable columns={['AI workflow moment', 'What AI helped with', 'What still required human direction']} rows={aiWorkflowRows} />
          </Section>

          <Section id="visual-design" number="18" eyebrow="Visual Design System" title="The visual system balances sports energy with financial readability.">
            <p>The visual identity of CapLab uses a dark sports-technology style supported by neon lime, purple, blue, red, and neutral interface colors. The dark dashboard screens create a command-center feeling, while the lighter content areas make charts, rosters, and settings easier to read. This combination works well because the product has two personalities: high-energy sports strategy and structured financial analysis.</p>
            <p>The strongest visual pattern is the use of high-contrast cards, bold headings, and accent colors for interactive states. Lime is used for active navigation, primary actions, and positive/high-visibility moments. Purple and blue support team comparison and analytics. Red is used for risk, failed states, cap penalties, and dead money. Green communicates success or availability. This color system should remain consistent because users will learn to associate colors with meaning over time.</p>
            <p>The typography should continue to prioritize readability. Player names, salaries, projected wins, cap thresholds, and action labels need to be immediately visible. Supporting details such as position, age, contract years, ratings, and notes can sit lower in the hierarchy. Since CapLab is data-heavy, spacing and alignment are part of the design system, not decoration. Clean spacing prevents the app from feeling like a spreadsheet and helps users understand which information belongs together.</p>
            <DataTable columns={['Design element', 'Current direction', 'Purpose']} rows={designRows} />
          </Section>

          <Section id="information-architecture" number="19" eyebrow="Information Architecture and Interaction Design" title="The navigation maps to different modes of roster thinking.">
            <p>The navigation gives CapLab a strong information architecture. Each tab represents a different mode of roster thinking: Dashboard for overview, Trade Machine for transaction building, Rosters for player data, Analytics for performance comparison, Financial Planning for long-term consequences, Free Agents for market moves, Draft War Room for future assets, and AI Trade Analyzer for AI-supported ideation. This structure makes the app feel broad but organized.</p>
            <p>The interaction design should continue to prioritize feedback. Every action should create a visible response. When a player is added to a trade, outgoing salary should update. When a pick is unavailable, the app should show why. When a user signs a free agent, roster size and cap status should change. When AI suggests a trade, the app should label assumptions and allow the user to inspect the reasoning. This is how the app builds trust: it makes the logic visible.</p>
            <p>The product should also avoid dead ends. A failed trade should not simply say no. It should explain what failed and invite the user to adjust the scenario. A cap warning should not only turn red. It should define the risk. A draft restriction should not only lock a pick. It should explain whether the issue is protection, Stepien Rule, or apron impact. These interaction details are what turn the app into a learning tool.</p>
          </Section>

          <Section id="data-logic" number="20" eyebrow="Data, Logic, and System Requirements" title="A trusted cap product needs structured data and repeatable logic.">
            <p>CapLab requires structured data to become a working product. The prototype can use representative data, but a production version would need reliable player, team, contract, cap threshold, draft pick, free agent, and scenario data. Because many of these entities are related, a relational database is a strong fit. Teams have players, players have contracts, contracts have yearly salary amounts, teams have picks, picks have restrictions, scenarios include assets, and users have workspaces.</p>
            <p>The logic layer is just as important as the interface. A salary cap product has to distinguish between calculations and suggestions. Salary totals, roster counts, cap status, trade validation, pick availability, and future projections should come from structured rules and data. AI-generated ideas can sit on top of that foundation, but the app should not rely on AI alone to determine whether a transaction is valid. A trusted product needs repeatable logic.</p>
            <h3>Core data entities</h3>
            <DataTable columns={['Data entity', 'Example fields', 'Why it matters']} rows={dataRows} />
            <h3>Core logic modules</h3>
            <DataTable columns={['Logic module', 'MVP behavior', 'Later expansion']} rows={logicRows} />
          </Section>

          <Section id="technical-plan" number="21" eyebrow="Technical Development and Self-Learning Plan" title="Moving from prototype to product requires full-stack learning.">
            <p>The prototype also makes the technical path clearer. To move from a Figma prototype into a working product, CapLab needs front-end development, backend logic, cloud infrastructure, database design, authentication, deployment, and a data update process. Some of these skills go beyond what is usually covered in a design-focused curriculum, so part of the project is independent learning. The app is not only a design challenge; it is also a full-stack product challenge.</p>
            <p>React and Next.js are strong choices for the front end because the app depends on reusable components, interactive state, dynamic routes, modals, dashboards, and data-driven views. TypeScript would help make data structures more reliable. Tailwind CSS can support the current visual system with consistent spacing, colors, and responsive layouts. For charts, a library such as Recharts or a similar React charting tool could support salary distributions, projections, radar charts, and impact visualizations.</p>
            <p>On the backend, CapLab needs APIs to load teams, players, contracts, picks, scenarios, and user workspaces. A SQL database such as PostgreSQL would fit the relational structure of the data. AWS can support deployment, authentication, storage, scheduled jobs, and serverless functions for the trade logic engine. The most important technical goal is to build a stable MVP first, then add advanced AI and analytics after the core workflow works.</p>
            <DataTable columns={['Skill or tool', 'Why it is needed for CapLab', 'Learning/build outcome']} rows={techRows} />
          </Section>

          <Section id="accessibility-evaluation" number="22" eyebrow="Accessibility, Usability, and Evaluation" title="The app should test understanding, not only visual preference.">
            <p>Because CapLab is data-heavy, accessibility and usability cannot be treated as final polish. Users need to read dense player lists, compare salary values, understand charts, interpret warnings, and interact with drag-and-drop trade elements. If these screens rely only on color, small text, or mouse interaction, the product will exclude users and create confusion. Accessibility should be part of the design and development plan from the beginning.</p>
            <p>The product should not rely on red, yellow, and green alone. Every warning or success state should include text. Charts should include labels and written summaries. Forms and inputs should have clear names. Keyboard users should be able to navigate modals, search fields, dropdowns, and trade actions. If drag-and-drop is used, an alternate add/remove interaction should also exist so the Trade Machine remains usable without a mouse.</p>
            <p>Evaluation should test understanding, not only visual preference. A user might say the app looks polished but still misunderstand why a trade fails. The testing plan should ask users to complete tasks and then explain the result in their own words. If users can explain cap status, pick restrictions, or trade outcomes after using CapLab, the product is doing more than displaying data; it is teaching the logic behind the decision.</p>
            <DataTable columns={['Evaluation method', 'What it tests', 'Example prompt']} rows={evaluationRows} />
          </Section>

          <Section id="challenges" number="23" eyebrow="Challenges and Constraints" title="The MVP must manage scope, rule complexity, and data trust.">
            <p>CapLab is ambitious because it sits at the intersection of sports rules, software development, interface design, data accuracy, and AI. The biggest challenge is NBA rule complexity. Cap rules include thresholds, exceptions, team-specific statuses, trade matching, hard-cap triggers, draft restrictions, and cases that change depending on context. The app must start with a manageable MVP and clearly label what is simplified before expanding into deeper rule coverage.</p>
            <p>A second challenge is data accuracy and sourcing. Player salaries, team rosters, free agents, draft picks, and cap thresholds change. A working product would need a reliable data strategy, including source approval, update frequency, validation, and last-updated notes. For a prototype or portfolio demo, sample data is acceptable. For a public product, stale or unlicensed data could damage trust.</p>
            <p>A third challenge is managing scope. The current app includes many strong product ideas: AI market alerts, Draft War Room, Injury Stress Test, free agent signing, financial planning, collaboration, and AI trade generation. These features are valuable, but they should not all be treated as first-build requirements. The MVP should prove the central workflow first: workspace, dashboard, roster data, trade machine, result explanation, and save/share. The other modules can phase in after that foundation is stable.</p>
            <DataTable columns={['Challenge', 'Risk', 'Response']} rows={challengeRows} />
          </Section>

          <Section id="roadmap" number="24" eyebrow="Product Roadmap" title="The best path forward is to build CapLab in phases.">
            <p>The best path forward is to build CapLab in phases. The current prototype provides a strong product vision, but the first working version should focus on the core loop. A user should be able to enter a workspace, select a team, review the dashboard, inspect rosters, build a trade, understand the result, and share or save the scenario. That loop is the product foundation. Everything else becomes more useful once that foundation works.</p>
            <p>After the MVP, the product can add deeper analytics, financial planning, free agency, draft tools, and AI assistance. The roadmap should be disciplined because each feature adds data requirements and logic complexity. The goal is not to build the entire sports universe immediately. The goal is to prove that CapLab can make roster strategy clearer, then expand from that strength.</p>
            <DataTable columns={['Phase', 'Focus', 'Outcome']} rows={roadmapRows} />
          </Section>

          <Section id="professional-positioning" number="25" eyebrow="Professional Positioning" title="CapLab demonstrates product thinking across design, sports analytics, software, and strategy.">
            <p>CapLab represents a product direction that combines design, sports analytics, software development, and business strategy. The current prototype shows a clear progression from an app idea into a more complete product system. It includes the surfaces users would expect from a professional web app: onboarding, workspaces, dashboards, rosters, trade tools, analytics, financial planning, AI support, collaboration, and sharing.</p>
            <p>The project also shows a realistic development mindset. It does not pretend that the prototype is already a finished platform. Instead, it identifies what has been designed, what needs to be built, what AI helped accelerate, what still requires human judgment, and what technical skills are needed to move forward. That honesty is valuable when presenting the work to hiring managers, partners, or investors because it shows both vision and execution awareness.</p>
            <p>At its strongest, CapLab is not just about basketball salaries. It is about making complex decision systems easier to understand. NBA roster building happens at the intersection of talent, money, timing, restrictions, and risk. CapLab gives that intersection a visual and interactive home.</p>
          </Section>

          <Section id="appendix" eyebrow="Appendix" title="Updated Screen Inventory and Placement Plan">
            <p>The current screenshots should be used strategically. Each image should support a specific part of the product story instead of appearing randomly. The strongest screenshots for the main body are the entry screen, workspace selection, dashboard, Trade Machine, analytics, financial planning, Draft War Room, AI Trade Analyzer, and share modal. Supporting screens can appear in the appendix or in a portfolio case study.</p>
            <DataTable columns={['Image', 'Screen / feature', 'Best placement']} rows={appendixRows} />
            <h3>Thumbnail reference</h3>
            <FigureGrid columns={3} figures={allFigures} />
          </Section>
        </main>
      </div>
    </div>
  )
}

export default App
