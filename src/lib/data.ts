export const company = {
  name: 'Unique Air Duct',
  phone: '(555) 847-2190',
  email: 'info@uniqueairduct.com',
  location: 'Los Angeles, CA',
  city: 'Los Angeles',
  state: 'CA',
  state_full: 'California',
  tagline: 'Professional air duct cleaning services focused on providing new air quality for your home.',
  year_established: '2012',
  certifications: ['NADCA Certified', 'EPA Compliant', 'Licensed', 'Insured', 'Bonded'],
};

export const services = [
  {
    slug: 'residential-air-duct-cleaning',
    name: 'Residential Air Duct Cleaning',
    icon: 'Home',
    short_description: 'Full-system residential air duct cleaning using NADCA-certified negative-pressure equipment. We clean every supply and return vent in your home, removing dust, pet dander, mold spores, and allergens for measurably cleaner indoor air.',
    full_description: [
      'The average California home accumulates 40 pounds of dust in its ductwork every year, and that dust circulates through your living spaces every time the HVAC system runs. Residential air duct cleaning from Unique Air Duct removes that buildup completely, improving both air quality and system efficiency. Families with allergies, asthma, or young children see the most dramatic results, but every household benefits from air that does not carry years of trapped contaminants.',
      'Our process begins with a thorough duct inspection using a camera scope to document what is inside your system before we start. We then connect our truck-mounted negative-pressure unit to your main trunk line and work methodically through every supply and return vent in the home, agitating debris with rotary brushes and extracting it under continuous negative pressure so nothing escapes back into your living space. We clean vent covers, grilles, air handlers, and blower components as part of the standard service.',
      'Unique Air Duct has completed more than 8,500 residential duct cleanings across Los Angeles and surrounding California communities. Our flat-rate pricing means you know the full cost before we begin, and our 100% satisfaction guarantee means we return at no charge if anything does not meet your expectations.',
    ],
    features: [
      'Full negative-pressure source removal, not just vacuuming',
      'NADCA-certified technician on every job',
      'Before-and-after interior duct photography',
      'All supply registers, return vents, and grilles cleaned',
      'Written post-service report provided',
      '100% satisfaction guarantee with free re-clean if needed',
    ],
    faq: [
      { question: 'How often should I have my home\'s air ducts cleaned?', answer: 'The NADCA recommends every 3 to 5 years for most homes. California households near wildfire-prone areas, homes with pets, or residences with anyone who has asthma or allergies benefit from cleaning every 2 to 3 years.' },
      { question: 'How long does a full residential air duct cleaning take?', answer: 'Most single-family homes in Los Angeles take 2 to 4 hours depending on square footage and the number of vents.' },
      { question: 'Will duct cleaning make a mess in my home?', answer: 'No. Our negative-pressure process keeps all debris contained within the duct system and our equipment.' },
    ],
  },
  {
    slug: 'commercial-air-duct-cleaning',
    name: 'Commercial Air Duct Cleaning',
    icon: 'Building',
    short_description: 'NADCA-compliant air duct cleaning for offices, retail spaces, medical facilities, and multi-unit buildings across California. We work around your business hours and provide full documentation for facilities compliance records.',
    full_description: [
      'Commercial duct systems accumulate contaminants at a higher rate than residential systems due to higher occupancy, greater air volume demands, and the variety of materials brought into the space. Unique Air Duct provides NADCA-compliant commercial duct cleaning for offices, retail centers, restaurants, medical offices, and multi-unit residential buildings throughout California.',
      'Our commercial process scales to any size facility. For larger systems we deploy multiple truck-mounted units and a crew of certified technicians working in coordinated zones to minimize disruption to your operation. We schedule around your business hours, including evenings and weekends.',
      'California commercial property owners and building managers throughout the Los Angeles metro choose Unique Air Duct because we understand business timelines and compliance requirements.',
    ],
    features: [
      'Scalable crew size for any commercial facility',
      'After-hours and weekend scheduling available',
      'NADCA-compliant process with full written documentation',
      'Before-and-after photography for compliance records',
      'Suitable for offices, restaurants, medical facilities, and multi-unit buildings',
      'Full commercial liability insurance coverage',
    ],
    faq: [
      { question: 'Can you clean ducts without shutting down our business?', answer: 'In most cases, yes. We work zone by zone in commercial buildings so that a large portion of the facility remains fully operational during cleaning.' },
      { question: 'Do you provide documentation for property managers or compliance purposes?', answer: 'Yes. Every commercial job includes a written post-service report with technician certification details, service date, scope of work, and before-and-after photographs.' },
      { question: 'How do you quote a commercial duct cleaning job?', answer: 'We conduct a free on-site assessment to measure your duct system and document access points before providing any quote.' },
    ],
  },
  {
    slug: 'dryer-vent-cleaning',
    name: 'Dryer Vent Cleaning',
    icon: 'Flame',
    short_description: 'Clogged dryer vents are the leading cause of home fires in California. Our dryer vent cleaning service removes built-up lint from the full length of the vent run, reducing fire risk and cutting drying times by up to 50%.',
    full_description: [
      'The U.S. Fire Administration reports that clogged dryer vents cause approximately 2,900 home fires every year in the United States. In California, where homes often have longer dryer vent runs due to layout requirements, this risk is even more pronounced.',
      'We use flexible rotary brush systems that travel the full length of your dryer vent, breaking up and extracting lint compaction at every point in the run including bends and elbows where buildup concentrates most heavily.',
      'Unique Air Duct recommends annual dryer vent cleaning for all California homes, and every 6 months for households that do 8 or more loads per week.',
    ],
    features: [
      'Full-length rotary brush cleaning through every bend and elbow',
      'Vent termination cap inspection and clearing',
      'Prohibited flexible foil identification and documentation',
      'Code compliance check on vent length and material',
      'Before-and-after airflow measurement',
      'Reduces drying time and lowers energy costs',
    ],
    faq: [
      { question: 'How do I know if my dryer vent needs cleaning?', answer: 'The clearest signs are clothes taking more than one cycle to dry, the dryer running hot to the touch, a burning smell during operation, or a dryer that shuts off mid-cycle.' },
      { question: 'Can you clean a dryer vent that runs through multiple floors or walls?', answer: 'Yes. Our flexible rotary brush systems navigate multi-story vent runs and multiple bends.' },
      { question: 'How long does dryer vent cleaning take?', answer: 'Most dryer vent cleanings take 45 minutes to 90 minutes.' },
    ],
  },
  {
    slug: 'air-duct-sanitizing',
    name: 'Air Duct Sanitizing and Deodorizing',
    icon: 'Leaf',
    short_description: 'After duct cleaning, our EPA-registered sanitizing treatment kills mold spores, bacteria, and odor-causing microorganisms that physical cleaning alone cannot reach.',
    full_description: [
      'Physical duct cleaning removes visible dust, debris, and loose biological material, but microscopic mold spores and bacteria can cling to duct surfaces even after a thorough cleaning. Unique Air Duct\'s sanitizing service applies an EPA-registered, non-toxic antimicrobial treatment throughout your entire duct system.',
      'Our sanitizing agent is fogged through the duct system using specialized equipment that ensures full surface coverage on all duct walls. The treatment kills mold spores, bacteria, and odor-causing microorganisms on contact and leaves a residual layer that inhibits regrowth for up to 3 months.',
      'Air duct sanitizing is particularly recommended for California homes that have experienced water intrusion, flooding, or visible mold in other areas of the home.',
    ],
    features: [
      'EPA-registered, non-toxic antimicrobial treatment',
      'Full duct system fogging for 100% surface coverage',
      'Kills mold spores, bacteria, and odor-causing microorganisms',
      'Residual protection inhibits regrowth for up to 3 months',
      'Safe for homes with children, pets, and respiratory sensitivities',
      'Available as a standalone service or cleaning add-on',
    ],
    faq: [
      { question: 'Is the sanitizing treatment safe for my family and pets?', answer: 'Yes. The EPA-registered antimicrobial product we use is specifically formulated to be non-toxic to humans and animals after application.' },
      { question: 'Will sanitizing remove the musty smell coming from my vents?', answer: 'In most cases, yes. Musty odors from vents are typically caused by mold or bacteria growing on duct surfaces.' },
      { question: 'How often should I have my ducts sanitized?', answer: 'We recommend sanitizing every 12 to 18 months as part of a regular duct maintenance plan.' },
    ],
  },
  {
    slug: 'hvac-coil-cleaning',
    name: 'HVAC Coil Cleaning',
    icon: 'Thermometer',
    short_description: 'Dirty evaporator and condenser coils reduce your HVAC system\'s cooling efficiency by up to 30% and shorten equipment life. We deep-clean coils using no-rinse foaming treatment that restores heat transfer.',
    full_description: [
      'Your HVAC system\'s evaporator and condenser coils are responsible for transferring heat, and when they become coated in dust and grime, that transfer becomes increasingly inefficient. In California\'s warm climate, dirty coils are one of the most expensive and overlooked maintenance failures homeowners face.',
      'Unique Air Duct\'s HVAC coil cleaning service applies a professional-grade no-rinse foaming coil cleaner that penetrates deep into the coil fins, breaks down grease and dust accumulation, and drains away through the condensate system.',
      'Most customers see a 15% to 25% reduction in their electricity bill during the first full cooling season after a coil cleaning.',
    ],
    features: [
      'Evaporator and condenser coil deep cleaning',
      'No-rinse foaming treatment safe for all coil types',
      'Condensate tray and drain line cleaning included',
      'Restores heat transfer efficiency and reduces energy use',
      'Extends compressor and equipment life',
      'Bundled discount available with air duct cleaning',
    ],
    faq: [
      { question: 'How do I know if my coils need cleaning?', answer: 'Common signs include longer cooling cycles, higher electricity bills, reduced airflow from vents, or ice forming on the indoor unit.' },
      { question: 'How often should HVAC coils be cleaned in California?', answer: 'Given California\'s long cooling season and dust levels, we recommend annual coil cleaning.' },
      { question: 'Will coil cleaning void my HVAC warranty?', answer: 'No. Coil cleaning performed by a certified technician using appropriate products does not void manufacturer warranties.' },
    ],
  },
  {
    slug: 'air-duct-sealing',
    name: 'Air Duct Sealing and Leak Repair',
    icon: 'Layers',
    short_description: 'Leaky ducts waste up to 30% of your conditioned air before it reaches your rooms. We locate gaps, cracks, and disconnected sections using pressure testing and seal them with professional-grade mastic.',
    full_description: [
      'The U.S. Department of Energy estimates that the typical American home loses 20% to 30% of conditioned air through duct leaks. In California, where cooling costs are among the highest in the nation, duct leaks are a direct and measurable drain on your monthly energy budget.',
      'Our duct sealing process begins with a duct pressure test that quantifies how much air your system is losing and locates the zones with the greatest leakage. We then apply professional-grade aerosol mastic sealant or foil-backed mastic paste.',
      'Duct sealing is one of the highest return-on-investment home improvements available to California homeowners.',
    ],
    features: [
      'Duct pressure testing to quantify and locate leaks',
      'Professional aerosol mastic and foil-tape sealing',
      'All repairs meet California Title 24 energy code',
      'Written warranty on all sealed connections',
      'Bundled discount available with air duct cleaning',
      'Measurable energy savings within first cooling season',
    ],
    faq: [
      { question: 'How do I know if my ducts are leaking?', answer: 'The most common signs are rooms that are consistently hotter or cooler than other rooms, dust visible around supply registers.' },
      { question: 'Can you seal ducts that are in the attic or crawlspace?', answer: 'Yes. The majority of duct leaks occur in attic-mounted and crawlspace duct systems, and our technicians are equipped to work in both environments.' },
      { question: 'Is duct sealing a permanent fix?', answer: 'Professional mastic sealing is designed to last the lifetime of the duct system.' },
    ],
  },
  {
    slug: 'mold-remediation-ducts',
    name: 'Mold Remediation in Ductwork',
    icon: 'ShieldCheck',
    short_description: 'Mold inside your duct system spreads spores to every room in your home every time the HVAC runs. Our certified mold remediation process removes mold colonies, treats affected surfaces, and prevents recurrence.',
    full_description: [
      'Mold inside air ducts is a serious indoor air quality problem. Every time your HVAC system runs, it distributes mold spores from contaminated ductwork throughout your entire home. Unique Air Duct provides certified duct mold remediation that goes beyond surface cleaning to fully eliminate active mold colonies.',
      'Our mold remediation process begins with a camera inspection to map the extent and location of mold growth inside your system. We then apply EPA-registered fungicidal agents to all affected surfaces and perform a complete physical removal of dead mold material using HEPA-filtered negative-pressure equipment.',
      'California homeowners who have noticed a musty smell from their vents, visible mold at vent registers, or have recently experienced water intrusion near their HVAC system should schedule a duct mold inspection immediately.',
    ],
    features: [
      'Camera inspection to map full extent of mold colonization',
      'EPA-registered fungicidal treatment with documented dwell time',
      'HEPA-filtered negative-pressure physical mold removal',
      'Protective antimicrobial coating to prevent recurrence',
      'IICRC S520 standards-compliant process',
      'Post-remediation clearance report provided',
    ],
    faq: [
      { question: 'How do I know if I have mold in my air ducts?', answer: 'Common signs include a persistent musty or earthy smell that appears when the HVAC runs, visible black or green discoloration around vent covers.' },
      { question: 'Can mold in ducts make my family sick?', answer: 'Yes. Airborne mold spores from duct systems can cause allergic reactions, asthma flare-ups, sinus congestion, headaches.' },
      { question: 'Will remediation permanently remove the mold?', answer: 'Our process removes active mold colonies and applies a barrier that inhibits regrowth.' },
    ],
  },
  {
    slug: 'new-construction-duct-cleaning',
    name: 'New Construction Duct Cleaning',
    icon: 'HardHat',
    short_description: 'New homes in California are filled with construction debris before the first breath of conditioned air. Our post-construction duct cleaning removes drywall dust, wood particles, insulation fragments, and adhesive residues.',
    full_description: [
      'When a new home is built, the HVAC duct system is installed months before the building is complete. Throughout the remaining construction, drywall dust, sawdust, insulation fragments, spray foam residue, and construction adhesives settle into and accumulate inside the open ductwork.',
      'Unique Air Duct\'s new construction cleaning protocol is more intensive than standard residential cleaning because of the volume and variety of construction debris typically present. We use high-CFM truck-mounted equipment, rotary brush agitation, and HEPA filtration.',
      'We work directly with California home builders, real estate developers, and new homeowners completing move-in preparation.',
    ],
    features: [
      'Removes drywall dust, sawdust, insulation, and adhesive residue',
      'High-CFM equipment designed for heavy construction debris loads',
      'HEPA filtration captures fine silica and fiberglass particles',
      'Inspection for accidentally sealed foreign objects',
      'Builder-tier pricing for multi-unit projects',
      'Typically completed in under 3 hours for single-family homes',
    ],
    faq: [
      { question: 'Does the builder clean the ducts before I move in?', answer: 'Most California builders do not include post-construction duct cleaning as a standard service.' },
      { question: 'Is new construction duct cleaning the same as regular residential cleaning?', answer: 'No. New construction cleaning involves significantly more debris volume and a wider variety of materials.' },
      { question: 'When is the best time to schedule post-construction cleaning?', answer: 'The ideal time is after all construction work is complete but before you move furniture in.' },
    ],
  },
  {
    slug: 'indoor-air-quality-testing',
    name: 'Indoor Air Quality Testing',
    icon: 'Gauge',
    short_description: 'Before you clean, know what you are cleaning. Our indoor air quality testing measures particulate matter, mold spores, VOCs, carbon monoxide, and humidity levels so you have a factual baseline.',
    full_description: [
      'Indoor air quality testing gives you objective data about what is actually in the air your family breathes. In California, indoor air quality concerns range from wildfire smoke particulates to off-gassing from building materials, elevated mold spore counts from coastal humidity, and carbon monoxide risks from aging gas appliances.',
      'Unique Air Duct\'s air quality testing service measures PM2.5 and PM10 particulate matter, total volatile organic compounds, carbon monoxide, carbon dioxide, mold spore counts, and relative humidity levels. You receive a written report with all measurements compared to EPA and ASHRAE reference values.',
      'Air quality testing is an ideal first step for California homeowners who have recently purchased a home, are experiencing unexplained health symptoms, or are preparing to sell.',
    ],
    features: [
      'Measures PM2.5, PM10, VOCs, CO, CO2, mold spores, and humidity',
      'Testing conducted while HVAC is running for accurate circulation data',
      'Written report with EPA and ASHRAE reference value comparisons',
      'Specific remediation recommendations included in report',
      'Pre- and post-service testing available to document improvement',
      'Ideal for new home purchases, renovations, and health-concern investigations',
    ],
    faq: [
      { question: 'What does indoor air quality testing involve?', answer: 'Our technician places calibrated sensors in key areas of your home and runs the HVAC system through a full cycle to measure what the system circulates.' },
      { question: 'Is air quality testing necessary before duct cleaning?', answer: 'Testing is not required before cleaning, but it gives you a factual baseline that proves the cleaning worked.' },
      { question: 'What level of indoor air quality is considered healthy?', answer: 'The EPA and ASHRAE have published reference values for all major air quality indicators. Our reports compare your readings against these standards.' },
    ],
  },
];

export const areas = [
  {
    slug: 'los-angeles',
    name: 'Los Angeles',
    description: 'Los Angeles homeowners deal with a unique combination of wildfire smoke infiltration, high pollen counts from native landscaping, and freeway particulate matter that accumulates inside residential duct systems faster than in most US cities.',
    highlights: [
      'Same-week scheduling for homes throughout the City of Los Angeles',
      'Wildfire smoke particulate removal specialist serving LA since 2012',
      'Flat-rate pricing with no added LA traffic or distance fees',
    ],
  },
  {
    slug: 'san-fernando-valley',
    name: 'San Fernando Valley',
    description: 'The San Fernando Valley\'s combination of intense summer heat and arid dusty air means HVAC systems run longer and accumulate contaminants faster than in cooler parts of California.',
    highlights: [
      'Serving Burbank, Van Nuys, Encino, and all Valley communities',
      'Valley-specific expertise in desert dust and high-heat HVAC stress',
      'Next-day appointments available for Valley homeowners',
    ],
  },
  {
    slug: 'pasadena',
    name: 'Pasadena',
    description: 'Pasadena\'s older housing stock and proximity to the foothills means many homes have duct systems that have never been professionally cleaned, as well as elevated wildfire smoke risk.',
    highlights: [
      'Specialized in older duct systems common in Pasadena\'s historic homes',
      'Wildfire smoke remediation for foothill-adjacent properties',
      'Serving Pasadena and Altadena with same-week availability',
    ],
  },
  {
    slug: 'long-beach',
    name: 'Long Beach',
    description: 'Long Beach homes near the port face elevated diesel particulate levels, while coastal properties deal with salt air humidity that promotes biological growth inside duct systems.',
    highlights: [
      'Port proximity expertise for homes with elevated diesel particulate exposure',
      'Coastal humidity mold remediation for oceanfront and near-shore properties',
      'Full-service air duct cleaning and sanitizing throughout Long Beach',
    ],
  },
  {
    slug: 'glendale',
    name: 'Glendale',
    description: 'Glendale homeowners benefit from Unique Air Duct\'s rapid response times and NADCA-certified service. The city\'s mix of hillside properties and denser residential neighborhoods creates varied HVAC challenges.',
    highlights: [
      'Rapid response service throughout Glendale with next-day availability',
      'Hillside home expertise for smoke infiltration and complex duct routing',
      'Residential and commercial duct cleaning for Glendale\'s diverse housing stock',
    ],
  },
  {
    slug: 'torrance',
    name: 'Torrance',
    description: 'Torrance and the South Bay represent one of Unique Air Duct\'s most active service areas, with a dense residential population of homes built primarily in the 1960s through 1980s.',
    highlights: [
      'Serving Torrance, Redondo Beach, Hawthorne, and all South Bay communities',
      'Experienced with 1960s to 1980s era duct systems common in the South Bay',
      'Full-service residential and commercial cleaning throughout the Torrance area',
    ],
  },
  {
    slug: 'santa-monica',
    name: 'Santa Monica',
    description: 'Santa Monica\'s coastal climate brings consistent marine layer humidity that makes duct systems prone to mold and bacterial growth, particularly in the dense multi-family housing stock near the beach.',
    highlights: [
      'Marine layer humidity expertise for coastal Santa Monica properties',
      'Mold remediation specialists for oceanfront and near-beach homes',
      'Indoor air quality testing available for health-conscious Santa Monica residents',
    ],
  },
  {
    slug: 'irvine',
    name: 'Irvine',
    description: 'Irvine\'s newer master-planned housing communities are filled with post-construction duct debris that many homeowners are unaware of, along with fine dust from nearby agricultural areas.',
    highlights: [
      'New construction duct cleaning specialists for Irvine\'s newer home developments',
      'Serving Irvine and surrounding Orange County communities with same-week availability',
      'Indoor air quality testing popular with health-focused Irvine families',
    ],
  },
];

export const testimonials = [
  { text: 'I had Unique Air Duct out to clean the system in our Pasadena home, which is from the 1940s and had never been properly serviced. The before photos they sent me were alarming and the after photos were remarkable. The difference in how the air smells in the house is something I noticed within the first hour.', author: 'Margaret T.', location: 'Pasadena, CA', rating: 5, service: 'Residential Air Duct Cleaning' },
  { text: 'We had a musty smell coming from our vents for two years and every other company we called just offered to clean the ducts without addressing the actual mold. Unique Air Duct did the camera inspection, showed us exactly where the mold was growing, and completed the full remediation in one visit.', author: 'David R.', location: 'Santa Monica, CA', rating: 5, service: 'Mold Remediation in Ductwork' },
  { text: 'My dryer was taking two full cycles to dry a single load and I figured it was just getting old. The technician from Unique Air Duct pulled what looked like a solid plug of lint out of my vent run and my dryer was back to drying in 45 minutes on the first cycle after the cleaning.', author: 'Christine L.', location: 'Torrance, CA', rating: 5, service: 'Dryer Vent Cleaning' },
  { text: 'We moved into a newly built home in Irvine and had Unique Air Duct clean the ducts before we moved furniture in. The amount of drywall dust and construction debris they pulled out of a brand new home was genuinely shocking.', author: 'James K.', location: 'Irvine, CA', rating: 5, service: 'New Construction Duct Cleaning' },
  { text: 'As a property manager with multiple buildings in Long Beach, I needed a company that could work around tenant schedules and provide documentation for our records. Unique Air Duct has handled three of our commercial properties now.', author: 'Patricia M.', location: 'Long Beach, CA', rating: 5, service: 'Commercial Air Duct Cleaning' },
  { text: 'I had the indoor air quality test done before and after duct cleaning, which I would recommend to anyone who wants actual proof the service worked. My particulate readings dropped by more than 60% after the cleaning.', author: 'Steven W.', location: 'Glendale, CA', rating: 5, service: 'Indoor Air Quality Testing' },
];

export const processSteps = [
  { step: 1, title: 'Schedule Your Free Inspection', description: 'Call us or book online and we will confirm your appointment within 2 hours. We offer same-week and next-day scheduling throughout Los Angeles and Southern California.', icon: 'Phone' },
  { step: 2, title: 'We Inspect and Document Your Ducts', description: 'Our NADCA-certified technician scopes your duct system with a camera, photographs current conditions, and gives you a written flat-rate quote before any work begins. No surprises.', icon: 'Scan' },
  { step: 3, title: 'Full Negative-Pressure Source Removal', description: 'We connect our truck-mounted equipment and work methodically through every vent, register, and air handler in your system, removing years of accumulated contaminants under continuous negative pressure.', icon: 'Wind' },
  { step: 4, title: 'Review, Clean Up, and Breathe Easy', description: 'We walk you through before-and-after photos, clean up completely, and send your post-service report by email. Your home smells cleaner and your HVAC runs better from the first cycle.', icon: 'CheckCircle' },
];

export const stats = [
  { value: '12+', label: 'Years in California' },
  { value: '8,500+', label: 'Ducts Cleaned' },
  { value: '4.9', label: 'Star Rating' },
  { value: '100%', label: 'Satisfaction Guaranteed' },
];

export const homeWhyUs = [
  { title: 'Before-and-After Photos Sent to You After Every Job', description: 'We photograph the inside of your ducts before we start and again once we finish, so you see exactly what was removed. No guessing, no trust required, just clear visual proof.', icon: 'Eye' },
  { title: 'NADCA-Certified Technicians on Every Visit', description: 'Every technician at Unique Air Duct holds active NADCA certification, the gold standard in the air duct cleaning industry.', icon: 'Award' },
  { title: 'Negative-Pressure Source Removal, Not Just a Vacuumed Sweep', description: 'We use truck-mounted negative-pressure equipment that pulls contaminants out of the entire duct system rather than just agitating debris deeper into your vents.', icon: 'Wind' },
  { title: 'Flat-Rate Pricing Confirmed Before We Touch a Single Vent', description: 'You receive a written, flat-rate quote after our inspection and that number never changes on job day. Zero surprise fees, no upsells, and no pressure.', icon: 'FileText' },
];

export const faqItems = [
  { question: 'How often should I have my air ducts cleaned?', answer: 'The NADCA recommends every 3 to 5 years for most homes. California households near wildfire-prone areas, homes with pets, or residences with anyone who has asthma or allergies benefit from cleaning every 2 to 3 years. We can assess your system during inspection and recommend the right schedule for your specific situation.' },
  { question: 'How do I know if my air ducts need cleaning?', answer: 'Common signs include increased dust on furniture and surfaces, musty or stale odors when the HVAC runs, visible dust or debris around vent registers, worsening allergy or asthma symptoms indoors, and reduced airflow from vents. If you cannot remember the last time your ducts were professionally cleaned, it is likely time.' },
  { question: 'What is negative-pressure source removal?', answer: 'Negative-pressure source removal connects a high-power truck-mounted vacuum unit to your duct system and creates a continuous suction throughout the entire duct network. This pulls contaminants out of the ducts rather than agitating them and pushing them deeper. Our rotary brush equipment dislodges buildup while the negative pressure extracts it immediately so nothing escapes into your living space.' },
  { question: 'How long does a typical duct cleaning take?', answer: 'Most single-family residential jobs take 2 to 4 hours depending on the size of the home and the number of vents. We give you an accurate time estimate when you book your appointment and our technicians arrive within a 30-minute arrival window.' },
  { question: 'Is duct cleaning safe for homes with pets and children?', answer: 'Yes. Our process does not use any chemicals in the standard cleaning service. We use physical mechanical agitation and vacuum extraction only. If you add our EPA-registered sanitizing treatment, we recommend keeping occupants out of treated rooms for 30 minutes after application.' },
  { question: 'Do you offer any guarantees?', answer: 'Yes. Unique Air Duct provides a 100% satisfaction guarantee on every service. If you are not fully satisfied after we complete the job, we will return and re-clean at no charge. We also provide written flat-rate quotes that never change on job day.' },
];

export const blogPosts = [
  {
    slug: 'how-often-air-duct-cleaning-california',
    title: 'How Often Should California Homeowners Clean Their Air Ducts?',
    excerpt: 'California\'s wildfire seasons, high pollen counts, and dry desert air create duct cleaning needs that are more frequent than NADCA\'s national baseline recommendations.',
    content: [
      'The NADCA recommends that most American homeowners have their air ducts professionally cleaned every 3 to 5 years. But California is not most places. The combination of annual wildfire smoke events, high ambient particulate levels in the LA basin, year-round pollen from drought-tolerant landscaping, and the coastal humidity that promotes biological growth in duct systems means that California homes accumulate duct contaminants significantly faster than the national average.',
      'Homes within 50 miles of recurring wildfire activity should consider cleaning every 2 to 3 years. During major wildfire events, smoke infiltrates even well-sealed homes and deposits fine particulate matter directly into duct systems. Homes with pets, residents with asthma or allergies, or households with infants and young children also benefit from a more frequent cleaning schedule.',
      'Unique Air Duct can assess your specific home during any service visit and give you a personalized recommendation based on what we find inside your system, your household composition, and your location within California.',
    ],
    category: 'Guides',
  },
  {
    slug: 'wildfire-smoke-air-ducts-california',
    title: 'What California Wildfires Do to Your Home\'s Air Ducts',
    excerpt: 'After a wildfire event in California, your home\'s duct system may be harboring fine smoke particles that continue circulating for months.',
    content: [
      'During a wildfire event, even homeowners who keep windows and doors closed are not fully protected from smoke infiltration. Fine PM2.5 particles from wildfire smoke are small enough to enter homes through gaps in the building envelope, infiltrate HVAC systems through return air vents, and coat the interior surfaces of ductwork with a layer of combustion byproducts.',
      'Months after a wildfire event, homes in affected areas of Southern California continue to show elevated indoor particulate counts that correlate with residual contamination inside the duct system. The HVAC system essentially becomes a reservoir that re-releases smoke contaminants into the living space every time it runs.',
      'Unique Air Duct recommends post-wildfire duct cleaning for any California home within the smoke-affected zone after a major fire event, regardless of whether visible smoke damage was observed inside the home.',
    ],
    category: 'Safety',
  },
  {
    slug: 'signs-dryer-vent-fire-risk-los-angeles',
    title: '5 Signs Your Dryer Vent Is a Fire Risk in Your Los Angeles Home',
    excerpt: 'Clogged dryer vents are a leading cause of home fires in California. These five warning signs mean your dryer vent needs immediate professional attention.',
    content: [
      'The U.S. Fire Administration attributes roughly 2,900 home fires per year to dryer vent blockages. In Los Angeles and Southern California, where many homes have longer vent runs due to California building layouts, the risk is elevated.',
      'The five most common warning signs are: clothes that take two or more cycles to dry completely, the exterior of the dryer becoming very hot to the touch during a cycle, a burning or scorched smell during operation, the dryer shutting off automatically mid-cycle, and visible lint accumulation around the exterior vent cap.',
      'Unique Air Duct offers dryer vent cleaning throughout Los Angeles and Southern California with appointments typically available within 2 to 3 business days.',
    ],
    category: 'Safety',
  },
  {
    slug: 'new-home-air-duct-cleaning-california',
    title: 'Why Your New California Home Needs Duct Cleaning Before You Move In',
    excerpt: 'California builders install duct systems months before construction finishes. By move-in day, those ducts are filled with drywall dust, sawdust, and insulation.',
    content: [
      'When you buy a new home in California, you naturally assume it is clean. But the interior of your duct system is a different story entirely. HVAC ductwork is installed in the framing phase of construction, often six months or more before you receive your keys.',
      'Common materials found inside new construction ducts include fine drywall silica dust, wood sawdust, fiberglass insulation fragments, spray foam residue, construction adhesive, and occasionally fasteners or small tools accidentally dropped into open vent openings.',
      'Unique Air Duct has cleaned hundreds of new construction homes throughout Los Angeles, Orange County, and the greater California market.',
    ],
    category: 'Tips',
  },
  {
    slug: 'indoor-air-quality-improve-home-california',
    title: '6 Ways to Improve Indoor Air Quality in Your California Home This Year',
    excerpt: 'California homeowners face air quality challenges both outdoors and indoors. These six evidence-based steps will measurably improve the air your family breathes.',
    content: [
      'California\'s outdoor air quality challenges make indoor air quality an increasingly important concern for families across the state. The EPA estimates that indoor air can be 2 to 5 times more polluted than outdoor air in the same location.',
      'The six most impactful improvements you can make are: professional air duct cleaning, annual HVAC filter upgrades to MERV-13 or higher, dryer vent cleaning, HVAC coil cleaning, a professional air quality test, and improving attic sealing to reduce wildfire smoke infiltration.',
      'Unique Air Duct can handle four of these six improvements directly: duct cleaning, dryer vent cleaning, coil cleaning, and indoor air quality testing.',
    ],
    category: 'Tips',
  },
];
