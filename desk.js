(function(){
  var WA = '917022271111';

  // Every answer below comes from Amit's resume, his videos or his own account.
  var P = [
    {id:'cost', label:'Our leads cost too much', tag:'Digital marketing',
     kw:['lead cost','cost per lead','cpl','cac','acquisition cost','customer acquisition','expensive','too expensive','cost too much','ad spend','ads','advertising','budget','roi','roas','google ads','meta ads','facebook ads','instagram ads','performance marketing','media spend','campaign','campaigns','leads'],
     look:['Cost per lead and cost per sale, channel by channel','Who the ads are aimed at, and which creatives they respond to','What happens to a lead after it arrives, because a cheap lead nobody works is still waste'],
     seen:'The House of Abhinandan Lodha · 2022–23 · ₹1.5 Cr a month in media',
     did:'I ran the full funnel across Google, Instagram, Facebook and LinkedIn, and kept tuning targeting, creatives and bidding.',
     res:'At Lodha, acquisition cost down 20% in a year, from ₹1.3 lakh to about ₹1.04 lakh per land parcel of ₹0.25 Cr and above. In 2026, as an entrepreneur, I brought it down to ₹20,000 per ₹1 Cr of property. At Club Mahindra, the lowest acquisition cost in the country.'},

    {id:'follow', label:'Leads come in but never get followed up', tag:'AI and technology',
     kw:['follow up','followup','follow-up','followed up','lead goes cold','leads go cold','going cold','qualification','qualify','qualifying','telecalling','tele calling','telemarketing','crm','lead management','conversion','conversions','response time','hot leads','leads','sales team','enquiries','inquiries'],
     look:['How fast the first call happens, and how many leads are never called at all','Whether leads are scored, de-duplicated and sorted before a person sees them','Who owns each lead from first click to close'],
     seen:'Lodha 2022–23 and Club Mahindra 2016–22',
     did:'At Lodha I built a Voice AI system to qualify leads and automate follow-up. At Club Mahindra I ran telemarketing funnels linked to the CRM for lead scoring, segmentation, de-duplication and conversion, with a central lead management system.',
     res:'Club Mahindra: the highest yield in the country.'},

    {id:'channel', label:'My dealers and distributors are not performing', tag:'Distribution',
     kw:['dealer','dealers','distributor','distributors','distribution','retailer','retailers','retail','channel','channel partner','channel partners','broker','brokers','franchise','franchisee','franchisees','appoint distributors','appointing distributors','distributor appointment','outlet','outlets','showroom','showrooms','network','sales network','reach','market coverage'],
     look:['How many outlets your market needs for its population, and how many you actually cover','Which outlets or partners give most of your sales, and which give almost none','How distributors are chosen and appointed, and how partners are paid and supported','Whether your field team and your partners see the same numbers'],
     seen:'Airtel, Idea Cellular and Tata Teleservices · 2004–15',
     did:'I ran distribution across 1.2 lakh+ outlets at Airtel, 7,700+ retailers at Idea, where I also launched the brand in Rajasthan, and 26 showrooms with 66 franchisees at Tata Teleservices. At Lodha I built a channel partner portal for broker onboarding, document sharing and commission tracking.',
     res:'Broker onboarding, documents and commissions handled through one portal at Lodha.'},

    {id:'escalate', label:'Customers escalate everything', tag:'Customer experience',
     kw:['complaint','complaints','escalation','escalations','escalate','escalates','customer care','customer service','customer support','support','call centre','call center','grievance','service quality','customer experience','cx','firefighting','angry customers','unhappy customers'],
     look:['The few reasons behind most escalations, counted','Which of them start in another department','What a customer could fix alone if the system allowed it'],
     seen:'Bharti Airtel, Karnataka · 2015–16 · 2.2 crore customers across prepaid, postpaid, MPLS, ILP, broadband and DTH',
     did:'I took over a role that brought about 24 escalations a day for approval. I rebuilt the customer experience across all product lines, redesigned provisioning and moved service to digital self-service.',
     res:'Major escalations fell from about 24 a day to about one a week, and that one was routine. Call centre cost down ₹6 million a month.'},

    {id:'process', label:'A process keeps breaking', tag:'Process and re-engineering',
     kw:['process','processes','error','errors','failure','failures','rework','defect','defects','quality','delay','delays','turnaround','bottleneck','bottlenecks','six sigma','inefficient','inefficiency','breaking','breaks','sla','tat','re-engineering','reengineering','slow'],
     look:['Where exactly it fails, measured and not guessed','Which step is the real bottleneck','Which fix removes the cause and not just the symptom'],
     seen:'Bharti Airtel, Karnataka · 2015–16',
     did:'I redesigned prepaid provisioning. I am a Six Sigma Green Belt and trained in the Theory of Constraints.',
     res:'Prepaid provisioning failures cut from 697 to 2 per million.'},

    {id:'paper', label:'Paperwork and approvals stuck across departments', tag:'Process and re-engineering',
     kw:['legal','paperwork','paper','documents','document','onboarding','approval','approvals','signature','signatures','agreement','agreements','manual','digitise','digitize','digitisation','digitization','digital process','departments','cross functional','cross-functional','compliance','forms','stuck'],
     look:['Walk the process end to end with every department in the room','Count the handoffs and the days spent waiting between them','Decide what legal must keep and what can safely go digital'],
     seen:'Club Mahindra · 2016–22 and Bharati Defence And Infrastructure Limited · 2026',
     did:'I digitised a critical legal onboarding process that ran across sales, marketing, IT, customer service, legal and business development. At Bharati in 2026 I built a travel plan, approval and cost management tool.',
     res:'The highest Gold Award in Mahindra, awarded by Anand Mahindra.'},

    {id:'ai', label:"We want AI but don't know where to start", tag:'AI and technology',
     kw:['ai','artificial intelligence','automation','automate','automating','chatbot','rpa','python','erp','tech team','it team','operating cost','operating costs','developers','voice ai','machine learning','genai','generative ai','llm','bot','bots'],
     look:['The repetitive step that eats the most staff hours','Whether the data for it exists and is clean','What a person must still decide'],
     seen:'The House of Abhinandan Lodha · 2022–23, Sviva · 2025 and Bharati Defence And Infrastructure Limited · 2026',
     did:'I built and deployed a Voice AI system for lead qualification and follow-up, alongside the CRM and sales tools around it. At Sviva in 2025 I learned AI in detail and used it with Python to automate work: a podcast tool that edits in an hour what took several hours, and photo editing cut from two days to two hours. At Bharati in 2026 I built in-house tools for execution, material management, project planning and execution, and travel planning, approval and cost management.',
     res:'Live at Lodha in the year acquisition cost fell 20%. At Sviva, two days of photo editing now takes two hours, which keeps prices competitive. What would once have cost a lakh to build can now be built for just thousands.'},

    {id:'tools', label:'My sales team lacks the right tools', tag:'AI and technology',
     kw:['sales tools','sales app','app','apps','presentation','field team','field sales','mobile','enablement','pitch','frontline','salespeople','salesperson','tools','software'],
     look:['What a salesperson does in a day, hour by hour',"Which question they cannot answer at the customer's table",'Whether the data they need is on their phone'],
     seen:'Club Mahindra 2016–22 and Lodha 2022–23',
     did:'At Club Mahindra I rolled out a Sales App and a central lead management system. At Lodha I built an interactive sales presentation module with data-driven tools for the frontline team.',
     res:'Club Mahindra: the highest yield and lowest acquisition cost in the country.'},

    {id:'small', label:"I'm a small business against bigger players", tag:'Digital marketing',
     kw:['small business','small','startup','start-up','msme','local','competitors','competition','bigger','big players','limited budget','low budget','no budget','small budget','tiny budget','budget cut','budget denied','less budget','newspaper','tv','level playing field'],
     look:['Exactly who your buyer is, by place, age and interest','One product and one small market to start with','Who already stands in front of your customer, such as retailers, and how to use them','What each rupee of spend brings back, every week'],
     seen:'Essar, Jodhpur · 2002 and Sviva · since 2023',
     did:'In 2002 at Essar in Jodhpur I was denied ₹25,000 for an event stand and given ₹4,000, while a bigger competitor took a stall. I got several retailers to put up our boards, gave them a better scheme and had leaflets handed out at every entrance. Digital lets a small business target an area as small as 1 to 1.5 km, by gender, age and interest, where newspaper and TV priced it out. At Sviva I apply the same methods to smaller brands.',
     res:"At the event, our presence and that day's prepaid activations rose many times over, and it paid off in the longer run. All of Sviva's own business comes through digital channels. At Sviva in 2023, an early ad with a ₹10,000 spend generated ₹2,00,000 in revenue, and kept bringing regular revenue for around a year and a half."},

    {id:'launch', label:'We are launching a new product', tag:'Distribution',
     kw:['launch','launching','new product','go to market','gtm','introduce','rollout','roll out','new service','pilot'],
     look:['One hero product and one small market first','Separate messages for the trade, the channel and the consumer','A feedback loop before you spend across the board'],
     seen:'Idea Cellular, Rajasthan · 2004–08 and Bharti Airtel · 2011–15',
     did:'At Idea I launched the brand in Rajasthan. At Airtel I launched Airtel Money and Photon+ end to end, including trade marketing, channel engagement and consumer communication.',
     res:'Airtel Money and Photon+ taken to market through the whole chain, from trade to consumer.'},

    {id:'presence', label:'Our website and Instagram bring no business', tag:'Digital marketing',
     kw:['website','site','seo','google ranking','ranking','rank','traffic','instagram','social media','social','organic','followers','reels','amazon','ecommerce','e-commerce','d2c','online store','visibility','online','no enquiries','content creation','organic content'],
     look:['What a visitor is meant to do next, and whether it is obvious','Which pages or posts bring any enquiry at all','Whether your keywords match what buyers actually search for'],
     seen:'SEO since 2007 · Sviva since 2023',
     did:'In 2007 I taught myself SEO and used it to generate leads for my organisation. At Sviva I run Instagram as a business generation tool, with SEO-led content and Amazon and D2C setup.',
     res:"All of Sviva's own business comes through digital channels."},

    {id:'deal', label:'A key decision-maker has said no to us', tag:'Sales and relationships',
     kw:['tender','tenders','bid','bids','big order','big deal','deal','key account','key accounts','decision maker','decision-maker','consultant','objection','objections','said no','rejected','lost the deal','negotiation','negotiate','trust','relationship','relationships','order'],
     look:['Pause before you react, because a decision made in the heat of the moment can cost far more than the time you take','Whether the no is about you, or about an earlier experience with your company','Who decides, and who advises the person who decides','What you can give the objector, in support, before you ask for anything'],
     seen:'Carrier Aircon, Hyderabad · 1999',
     did:'A consultant told me bluntly, on the phone, that he would not give a prestigious tender to Carrier, because of a past experience. I stopped the argument and we sat down for 30 minutes. Over several meetings I gave him all the support he needed until he trusted us. One meeting with the decision authority then settled it.',
     res:'We won the order, one of the most prestigious of my career.'},

    {id:'shrink', label:'Revenue has fallen but our costs have not', tag:'Turnaround',
     kw:['revenue','revenue drop','revenue fall','revenue down','revenue has fallen','sales are falling','sales falling','sales drop','sales down','falling','fallen','decline','declining','dropped','drop','shrinking','losing business','losing customers','disruption','disrupted','disrupt','obsolete','overheads','overhead','fixed cost','fixed costs','expenses','rent','survive','survival','turnaround','ai is killing','ai hit'],
     look:['Which costs you can cut without the customer noticing, starting with the largest fixed one','Which part of the business still pays, and how to keep it running while you rebuild the rest','Which customers still need what you do, and why technology cannot easily replace it','The technology behind the disruption. Knowing it is how you find the solution and keep growing'],
     seen:'Sviva · 2024',
     did:'After November 2024 our revenue fell 70% as AI hit product photography, while expenses stayed flat. I cut studio rent from ₹1.9 lakh to ₹0.92 lakh and kept both studios, one on rent and one on revenue share, so customers saw no change. I then moved the photography into the segment that holds up against AI, added content creation, and kept digital marketing running.',
     res:'Revenue back to similar levels within a year. Rent cut by about half, both studios kept open and no change for customers.'},

    {id:'speed', label:'Our work takes too long and costs too much to deliver', tag:'AI and technology',
     kw:['takes too long','take too long','too slow','manual work','repetitive','repetitive work','delivery time','production time','editing','turnaround time','costly to deliver','cost to deliver','margins','pricing','competitive pricing','price competition','undercut','undercutting','rpa','python','scripts'],
     look:['Which steps repeat every time and take the most hours','Which of them a script and an AI tool can do, and which still need a person’s judgement','How much of the time saved you can pass on in price'],
     seen:'Sviva · 2025',
     did:'In 2025 I learned AI in detail and used it with Python to automate repetitive work. We built a podcast tool that edits in an hour what took several hours, cut snippet creation from a huge task to an hour, and used the same approach in photo editing.',
     res:'Photo editing cut from two days to two hours. Work that needed several people is now done by one, and prices stayed highly competitive.'},

    {id:'team', label:'A big team with uneven results', tag:'Leadership and teams',
     kw:['team','teams','productivity','targets','target','performance','attrition','managers','hubs','uneven','motivate','motivation','accountability','supervision','staff','people'],
     look:['What the best and the weakest performers do differently, in numbers','Whether targets and incentives point at the right outcome','Whether managers see the data every week'],
     seen:'Club Mahindra · 2016–22',
     did:'I led a team of 500+ across all functions and ran customer acquisition for the South, including 200+ relationship managers, 5 telemarketing hubs with 170+ executives, and 96+ digital holiday events a year.',
     res:'The highest yield and lowest acquisition cost in the country.'}
  ];

  var form = document.getElementById('deskForm');
  var ta = document.getElementById('problem');
  var out = document.getElementById('result');
  var picks = document.querySelectorAll('.pick');
  if(!form || !ta || !out) return;

  function esc(s){
    return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  }
  function rx(k){
    return new RegExp('(^|[^a-z0-9])' + k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&') + '([^a-z0-9]|$)');
  }
  P.forEach(function(p){
    p.re = p.kw.map(function(k){ return {r: rx(k), w: k.indexOf(' ') > -1 ? 2 : 1}; });
  });
  function score(p, t){
    var s = 0;
    p.re.forEach(function(o){ if(o.r.test(t)) s += o.w; });
    return s;
  }
  function byId(id){
    for(var i = 0; i < P.length; i++){ if(P[i].id === id) return P[i]; }
    return null;
  }
  function waLink(text){
    return 'https://wa.me/' + WA + '?text=' + encodeURIComponent('Hello Amit, my problem: ' + text);
  }
  function askHtml(text){
    return '<div class="ask"><p>Send this problem to me as it is, and I will tell you where I would start.</p>' +
      '<a class="btn" href="' + esc(waLink(text)) + '" target="_blank" rel="noopener">Send it on WhatsApp</a></div>';
  }
  function cardHtml(p, alt){
    return '<article class="file' + (alt ? ' alt' : '') + '">' +
      '<div class="file-head"><span class="tagpill">' + esc(p.tag) + '</span><h3>' + esc(p.label) + '</h3></div>' +
      '<div class="file-grid">' +
        '<div><p class="lab">Where I would look first</p><ul>' +
          p.look.map(function(l){ return '<li>' + esc(l) + '</li>'; }).join('') + '</ul></div>' +
        '<div><p class="lab">Where I have met it</p><p class="seen">' + esc(p.seen) + '</p><p>' + esc(p.did) + '</p></div>' +
        '<div><p class="lab">Result</p><p class="res">' + esc(p.res) + '</p></div>' +
      '</div></article>';
  }
  function show(list, text, example){
    var h = '';
    if(example) h += '<p class="ex">Example. Pick any problem above, or describe yours.</p>';
    if(!list.length){
      h += '<div class="none"><h3>I have not written that one up yet</h3>' +
        '<p class="m">It may still be something I have dealt with. Send it to me as you wrote it.</p>' +
        askHtml(text) + '</div>';
    } else {
      list.forEach(function(p, i){ h += cardHtml(p, i > 0); });
      h += askHtml(text);
    }
    out.innerHTML = h;
  }
  function pressed(id){
    for(var i = 0; i < picks.length; i++){
      picks[i].setAttribute('aria-pressed', picks[i].getAttribute('data-id') === id ? 'true' : 'false');
    }
  }
  function reveal(){
    try{ out.scrollIntoView({behavior: 'smooth', block: 'nearest'}); }catch(e){}
  }

  form.addEventListener('submit', function(e){
    e.preventDefault();
    var text = ta.value.trim();
    pressed('');
    if(!text){
      out.innerHTML = '<div class="none"><h3>Describe the problem first</h3><p class="m">One line is enough, or pick the closest problem above.</p></div>';
      return;
    }
    var t = text.toLowerCase();
    var ranked = P.map(function(p, i){ return {p: p, s: score(p, t), i: i}; })
      .filter(function(x){ return x.s > 0; })
      .sort(function(a, b){ return b.s - a.s || a.i - b.i; })
      .slice(0, 2)
      .map(function(x){ return x.p; });
    show(ranked, text, false);
    reveal();
  });

  picks.forEach(function(b){
    b.addEventListener('click', function(){
      var p = byId(b.getAttribute('data-id'));
      if(!p) return;
      ta.value = p.label;
      pressed(p.id);
      show([p], p.label, false);
      reveal();
    });
  });

  // Opens on a worked example so the desk shows what it does before anyone types.
  var first = byId('escalate');
  pressed(first.id);
  show([first], first.label, true);
})();

/* draw-on animation for the story diagrams: plays once when scrolled into view, tap to replay */
(function(){
  var figs=document.querySelectorAll('.ill');
  if(!figs.length||!('IntersectionObserver' in window))return;
  try{if(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;}catch(e){}
  document.documentElement.classList.add('anim');
  var io=new IntersectionObserver(function(list){
    list.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});
  },{threshold:.4});
  Array.prototype.forEach.call(figs,function(f){
    io.observe(f);
    f.addEventListener('click',function(){
      f.classList.remove('in');void f.getBoundingClientRect();f.classList.add('in');
    });
  });
})();
