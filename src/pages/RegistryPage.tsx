import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Globe, 
  ExternalLink, 
  Mail, 
  Search, 
  ShieldCheck, 
  Info,
  CheckCircle2,
  Filter,
  ArrowUpDown
} from 'lucide-react';
import { motion } from 'motion/react';

interface Domain {
  name: string;
  category: string;
  niche: string;
  description: string;
  valuationTier: 'Premium' | 'High-Value' | 'Exact Match';
  estimatedWorth: string;
  status: 'Instant Transfer' | 'Make Offer';
}

export default function RegistryPage() {
  const primaryDomain = "musetrap.com";
  
  const _emailUser = "info";
  const _emailHost = "musetrap.com";
  const contactEmail = `${_emailUser}@${_emailHost}`;
  
  const domains: Domain[] = [
    { 
      name: 'musetrap.com', 
      category: 'Creative Hubs & Media Portals',
      niche: 'Entertainment, digital agencies, content networks, creative collectives.',
      description: 'A catchy, memorable, category-defining exact match. Perfect brand name for an engaging community project or premium web portal.',
      valuationTier: 'Exact Match',
      estimatedWorth: '$15,000 - $25,000',
      status: 'Instant Transfer'
    },
    { 
      name: 'ambeth.com', 
      category: 'Premium Brandable female / Abstract',
      niche: 'High-end cosmetics, luxury fashion house, lifestyle blogging, wellness app.',
      description: 'Short, elegant 6-letter name with a delicate, premium sound. Exceptional brandability for healthcare, lifestyle, or cosmetic enterprises.',
      valuationTier: 'High-Value',
      estimatedWorth: '$3,500 - $6,000',
      status: 'Instant Transfer'
    },
    { 
      name: 'appliancecraft.com', 
      category: 'Home Goods & Smart Repair',
      niche: 'Domestic hardware supply, micro-electronics, direct-to-consumer machinery, smart homeware guides.',
      description: 'Authority exact-match domain for kitchenware engineering, appliance repair databases, or specialized smart home gear developers.',
      valuationTier: 'Premium',
      estimatedWorth: '$2,800 - $4,800',
      status: 'Make Offer'
    },
    { 
      name: 'aquaves.com', 
      category: 'Ecology & Hydration Innovation',
      niche: 'Premium bottled water, irrigation systems, marine tech, desalination SaaS.',
      description: 'Latin-derived fluid brandable blending aqua and waves. Evokes purification, energy, and pure ecological responsibility.',
      valuationTier: 'Premium',
      estimatedWorth: '$3,200 - $5,500',
      status: 'Instant Transfer'
    },
    { 
      name: 'arkba.com', 
      category: 'Abstract Short 5-Letter',
      niche: 'Corporate consulting, crypto-custody vaults, supply chain logistics, security protocols.',
      description: 'Rare and liquid 5-letter brandable. Clean DNS history, excellent fit for financial security and asset containment platforms.',
      valuationTier: 'High-Value',
      estimatedWorth: '$4,500 - $7,000',
      status: 'Instant Transfer'
    },
    { 
      name: 'armycore.com', 
      category: 'Military, Fitness & Gaming Lifestyle',
      niche: 'Tactical equipment merchants, intense outdoor fitness bootcamps, esports clans.',
      description: 'Aggressive, commanding, high-impact brand name. Outstanding for direct consumer survival apparel or community gaming guilds.',
      valuationTier: 'Premium',
      estimatedWorth: '$3,800 - $6,500',
      status: 'Instant Transfer'
    },
    { 
      name: 'arogram.com', 
      category: 'Aromatic & Lifestyle Technologies',
      niche: 'Scent-marketing platforms, modern coffee tech, holistic oil registries.',
      description: 'Lyrical blending of aroma and program / telegram. A fresh designator for sensory-rich direct consumer products.',
      valuationTier: 'Premium',
      estimatedWorth: '$2,500 - $4,200',
      status: 'Make Offer'
    },
    { 
      name: 'awesomedom.com', 
      category: 'Web Real Estate & Tech Hub',
      niche: 'Domain portfolio syndicates, dev resources, premium web services, online hosting.',
      description: 'Playful yet highly memorable brand perfect for domaining masterclasses, portfolio sales, or active developer communities.',
      valuationTier: 'Premium',
      estimatedWorth: '$2,000 - $3,800',
      status: 'Instant Transfer'
    },
    { 
      name: 'babeport.com', 
      category: 'Adult Entertainment & High-Density Media',
      niche: 'Subscription streaming, modeling collectives, social communities, content boards.',
      description: 'Highly memorable and search-optimized node. Built for instant recognition, retention, and immediate media syndication traffic.',
      valuationTier: 'High-Value',
      estimatedWorth: '$6,000 - $11,500',
      status: 'Instant Transfer'
    },
    { 
      name: 'bakelet.com', 
      category: 'FoodTech & Smart Kitchenware',
      niche: 'Baking community apps, specialized oven hardware, culinary recipe SaaS.',
      description: 'Charming diminutive of bake. Highly applicable for modern home-chef recipe delivery networks or smart e-commerce kitchen items.',
      valuationTier: 'Premium',
      estimatedWorth: '$3,000 - $5,200',
      status: 'Instant Transfer'
    },
    { 
      name: 'battistas.com', 
      category: 'Legacy Hospitality & Premium Food',
      niche: 'Italian restaurants, heritage wine importing, premium provisions, cookbooks.',
      description: 'Highly liquid surname-match domain. Commands natural authority for fine dining franchises, food distribution, or luxury catering.',
      valuationTier: 'Premium',
      estimatedWorth: '$4,000 - $7,500',
      status: 'Make Offer'
    },
    { 
      name: 'beamspread.com', 
      category: 'Sensing & Optics Technology',
      niche: 'LED lasers, LiDAR manufacturing, engineering optics, photometrics.',
      description: 'Factual physics/optics nomenclature. Ideal corporate authority positioning for lighting, industrial manufacturing, or radar startups.',
      valuationTier: 'Premium',
      estimatedWorth: '$4,500 - $8,000',
      status: 'Make Offer'
    },
    { 
      name: 'bluntgasm.com', 
      category: 'Cannabis Lifestyle & Content',
      niche: 'Premium pre-roll brands, dispensaries, culture media, social lounges.',
      description: 'Punchy, highly provocative lifestyle brand targeting top shelf cannabis audiences and dispensaries with maximum retention.',
      valuationTier: 'High-Value',
      estimatedWorth: '$5,000 - $9,500',
      status: 'Instant Transfer'
    },
    { 
      name: 'boobclub.com', 
      category: 'Adult & Wellness Community',
      niche: 'Health advocacy, body confidence networks, digital entertainment associations.',
      description: 'Highly viral, memorable, and premium social community title. Superb retention for modern digital subscription service platforms.',
      valuationTier: 'High-Value',
      estimatedWorth: '$12,000 - $18,000',
      status: 'Instant Transfer'
    },
    { 
      name: 'caviz.com', 
      category: 'Short Brandable Tech 5-Letter',
      niche: 'Cloud infrastructure, visual intelligence, architectural design tools, digital security.',
      description: 'Premium, modern 5-letter brandable. Elegant geometry and crisp pronunciation make it a formidable corporate moniker.',
      valuationTier: 'High-Value',
      estimatedWorth: '$5,500 - $9,000',
      status: 'Instant Transfer'
    },
    { 
      name: 'cellbeep.com', 
      category: 'Telecom & Micro-Messaging',
      niche: 'Emergency alerting systems, instant push channels, telemetry trackers.',
      description: 'An approachable, retro-forward telecom brandable. Perfect for SaaS messaging APIs, status checkers, or community newsletters.',
      valuationTier: 'Premium',
      estimatedWorth: '$2,800 - $4,500',
      status: 'Make Offer'
    },
    { 
      name: 'chosenspot.com', 
      category: 'Hyper-Local Discovery & Travel Guides',
      niche: 'Tourist agency curation, secret boutique directories, dining reservation apps.',
      description: 'An authoritative brandable emphasizing premium spatial curation, boutique travel recommendation platforms, or luxury property search.',
      valuationTier: 'Premium',
      estimatedWorth: '$3,200 - $5,800',
      status: 'Instant Transfer'
    },
    { 
      name: 'fockstate.com', 
      category: 'Physics & Advanced Engineering',
      niche: 'Quantum mechanics, scientific software, lab modeling, deep research labs.',
      description: 'Named directly after the pivotal quantum mechanics mathematical representation. High credibility for heavy tech and quantum startups.',
      valuationTier: 'Premium',
      estimatedWorth: '$3,500 - $6,000',
      status: 'Instant Transfer'
    },
    { 
      name: 'halfstash.com', 
      category: 'FinTech & Micro-Saving Software',
      niche: 'Fractional investment tools, digital pocket wallets, crypto stash managers.',
      description: 'Memorable finance/investment moniker. Evokes casual, modern retail investing, saving, and wealth preservation.',
      valuationTier: 'Premium',
      estimatedWorth: '$3,000 - $5,000',
      status: 'Instant Transfer'
    },
    { 
      name: 'houseofterra.com', 
      category: 'Ecological Living & Premium Architecture',
      niche: 'Sustainable interior design, green real estate development, organic homewares.',
      description: 'Evocative, premium-sounding domain. Connects craftsmanship, earthy materials, and architectural elegance directly.',
      valuationTier: 'Premium',
      estimatedWorth: '$4,200 - $7,000',
      status: 'Make Offer'
    },
    { 
      name: 'jalh.com', 
      category: 'Premium Short Brandable LLLL',
      niche: 'FinTech, SaaS, deep tech, global trademark-ready brand.',
      description: 'Extremely rare, highly liquid premium 4-letter LLLL.com. Unlocked, clean history, ready for immediate international routing.',
      valuationTier: 'High-Value',
      estimatedWorth: '$8,500 - $12,005',
      status: 'Instant Transfer'
    },
    { 
      name: 'kataf.com', 
      category: 'Symmetrical Short LLLLL',
      niche: 'Supply chains, high-end apparel agencies, direct manufacturing SaaS.',
      description: 'Rare 5-letter brandable with physical weight and smooth global syllables. Superb corporate shell name.',
      valuationTier: 'High-Value',
      estimatedWorth: '$5,000 - $8,000',
      status: 'Instant Transfer'
    },
    { 
      name: 'linkwhore.com', 
      category: 'Publishing & High-Density Networking',
      niche: 'Link tracking, SEO syndication engines, backlink analytical boards.',
      description: 'A punchy, memorable, and exceptionally viral moniker for advanced SEO tools, directories, or traffic routing platforms.',
      valuationTier: 'Premium',
      estimatedWorth: '$4,000 - $7,500',
      status: 'Make Offer'
    },
    { 
      name: 'medizer.com', 
      category: 'MedTech & Digital Health',
      niche: 'Prescription ordering, medical record portals, telemedicine software.',
      description: 'Highly professional clinical brandable. Instant semantic alignment with pharmaceutical, lab testing, or therapeutic applications.',
      valuationTier: 'High-Value',
      estimatedWorth: '$7,000 - $11,500',
      status: 'Instant Transfer'
    },
    { 
      name: 'omachines.com', 
      category: 'Industrial Machinery & Automation',
      niche: 'Robotic factories, machine learning components, hard-tech hardware distributors.',
      description: 'Superb corporate flag for smart automation systems, AI physical machinery builders, or technical manufacturing databases.',
      valuationTier: 'Premium',
      estimatedWorth: '$4,800 - $8,200',
      status: 'Make Offer'
    },
    { 
      name: 'palmheld.com', 
      category: 'Hardware & Mobile Devices',
      niche: 'Compact gadget makers, mobile accessories, productivity retro devices.',
      description: 'Memorable brandable capturing portable technology, handheld consoles, modern controller attachments, or lifestyle items.',
      valuationTier: 'Premium',
      estimatedWorth: '$3,500 - $5,800',
      status: 'Instant Transfer'
    },
    { 
      name: 'releafcanna.com', 
      category: 'Medical Cannabis & Lifestyle',
      niche: 'Cannabidiol stores, healing clinics, therapeutic oil labs.',
      description: 'Phonetic integration of relief and cannabis. Excellent customer recall and search relevance for legal cannabis dispensary networks.',
      valuationTier: 'Premium',
      estimatedWorth: '$3,800 - $6,400',
      status: 'Make Offer'
    },
    { 
      name: 'snackcore.com', 
      category: 'Direct Curation & Culinary Goods',
      niche: 'Bespoke treat treats, modern snack subscriptions, visual food communities.',
      description: 'Young, highly visual modern brand name. Perfectly captures aesthetic snack culture and specialized e-commerce pipelines.',
      valuationTier: 'Premium',
      estimatedWorth: '$2,500 - $4,500',
      status: 'Instant Transfer'
    },
    { 
      name: 'subhauler.com', 
      category: 'Commercial Shipping & Transport',
      niche: 'Logistics, delivery services, heavy hauling contracting, maritime logistics.',
      description: 'Industry-authoritative domain mapping direct cargo and heavy machinery transport queries across North America.',
      valuationTier: 'Premium',
      estimatedWorth: '$5,000 - $8,500',
      status: 'Make Offer'
    },
    { 
      name: 'surfmatic.com', 
      category: 'Automated Analytics & Ocean Sports',
      niche: 'Ad-tech engines, rapid surfing forecasts, oceanic gear ecommerce.',
      description: 'Playful blend of surfing and automatic. Fits premium ad bidding boards or dynamic marine forecasting applications perfectly.',
      valuationTier: 'Premium',
      estimatedWorth: '$3,200 - $5,400',
      status: 'Instant Transfer'
    },
    { 
      name: 'taijan.com', 
      category: 'Short Abstract LLLLLL',
      niche: 'Asian logistics, manufacturing suppliers, tech investment consortia.',
      description: 'Sleek, globally-minded 6-letter phonetic domain. Clean record, great for cross-border shipping or general corporate holdings.',
      valuationTier: 'High-Value',
      estimatedWorth: '$6,000 - $9,500',
      status: 'Instant Transfer'
    },
    { 
      name: 'thrillport.com', 
      category: 'Immersive Travel & High Adventure',
      niche: 'Action tourism booking, extreme sports networks, ticket reservation indexes.',
      description: 'Vibrant, action-forward branding. Perfect for travel agency niche excursions, ticketing platforms, or outdoor guides.',
      valuationTier: 'Premium',
      estimatedWorth: '$3,600 - $6,100',
      status: 'Instant Transfer'
    },
    { 
      name: 'vegginess.com', 
      category: 'Plant-Based & Healthy Living',
      niche: 'Vegan recipe aggregators, organic local networks, DTC meat-alternatives.',
      description: 'A crisp, friendly adjective-based dot-com. High clarity for clean-eating platforms, nutritional apps, or meal-prep operations.',
      valuationTier: 'Premium',
      estimatedWorth: '$4,000 - $6,800',
      status: 'Instant Transfer'
    },
    { 
      name: 'vehicraft.com', 
      category: 'Smart Automotive & Electric Mobility',
      niche: 'Custom car services, retro-fitting EV kits, automobile fleet software.',
      description: 'Dynamic blend of vehicle and craftsmanship. Evokes engineering mastery over next-generation transportation systems.',
      valuationTier: 'Premium',
      estimatedWorth: '$4,500 - $7,800',
      status: 'Make Offer'
    },
    { 
      name: 'wikisonic.com', 
      category: 'Acoustics Knowledge & Sound Tech',
      niche: 'Audio engineering manuals, microphone databases, musical equipment wikis.',
      description: 'Factual authority blend of wiki and sonic. Fits audio gear databases or cataloged audio restoration libraries flawlessly.',
      valuationTier: 'Premium',
      estimatedWorth: '$3,000 - $5,200',
      status: 'Instant Transfer'
    },
    { 
      name: 'wimsic.com', 
      category: 'Sophisticated Short Brandable',
      niche: 'Interactive software, game development studios, creative design agencies.',
      description: 'Soft phonetic variant of whimsical. Ideal for highly creative agencies, digital toy manufacturers, or branding consultancies.',
      valuationTier: 'High-Value',
      estimatedWorth: '$5,000 - $8,200',
      status: 'Instant Transfer'
    },
    { 
      name: 'zpewand.com', 
      category: 'Alternative Technology & Medical Science',
      niche: 'Zero-point energy devices, lab instrumentation, high-tech engineering gear.',
      description: 'Sci-fi influenced naming format targeting clean energy experiments, deep tech, and custom instrumentation builders.',
      valuationTier: 'Premium',
      estimatedWorth: '$2,400 - $4,000',
      status: 'Make Offer'
    },
    { 
      name: 'neaner.com', 
      category: 'Consumer Digital Goods',
      niche: 'Social applications, casual gaming platforms, consumer products.',
      description: 'Friendly, extremely catchy 6-letter CVCVCV pronounceable brandable dot-com name. High natural recall value.',
      valuationTier: 'Premium',
      estimatedWorth: '$3,000 - $5,500',
      status: 'Instant Transfer'
    }
  ];

  const [searchQuery, setSearchQuery] = React.useState<string>('');
  const [selectedTier, setSelectedTier] = React.useState<string>('All');
  const [sortBy, setSortBy] = React.useState<'alpha' | 'price-low' | 'price-high'>('alpha');
  
  const [isVerificationOpen, setIsVerificationOpen] = React.useState<boolean>(false);
  const [mathProblem, setMathProblem] = React.useState<{ num1: number; num2: number; answer: number }>({ num1: 5, num2: 4, answer: 9 });
  const [userAnswer, setUserAnswer] = React.useState<string>('');
  const [verificationError, setVerificationError] = React.useState<boolean>(false);
  const [isVerified, setIsVerified] = React.useState<boolean>(false);

  const openVerificationModal = () => {
    const num1 = Math.floor(Math.random() * 8) + 3; // 3 - 10
    const num2 = Math.floor(Math.random() * 8) + 2; // 2 - 9
    setMathProblem({ num1, num2, answer: num1 + num2 });
    setUserAnswer('');
    setVerificationError(false);
    setIsVerified(false);
    setIsVerificationOpen(true);
  };

  const handleVerifyAnswer = () => {
    if (parseInt(userAnswer.trim(), 10) === mathProblem.answer) {
      setIsVerified(true);
      setVerificationError(false);
    } else {
      setVerificationError(true);
    }
  };

  const filteredAndSortedDomains = React.useMemo(() => {
    let result = domains.filter(d => 
      d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.niche.toLowerCase().includes(searchQuery.toLowerCase())
    );

    if (selectedTier !== 'All') {
      result = result.filter(d => d.valuationTier === selectedTier);
    }

    if (sortBy === 'alpha') {
      result = [...result].sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === 'price-low' || sortBy === 'price-high') {
      const getNumericPrice = (pStr: string) => {
        const cleaned = pStr.replace(/[^0-9]/g, '');
        return cleaned ? parseInt(cleaned, 10) : 0;
      };
      result = [...result].sort((a, b) => {
        const pA = getNumericPrice(a.estimatedWorth);
        const pB = getNumericPrice(b.estimatedWorth);
        return sortBy === 'price-low' ? pA - pB : pB - pA;
      });
    }

    return result;
  }, [searchQuery, selectedTier, sortBy]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans antialiased selection:bg-red-200 selection:text-red-900 flex flex-col justify-between">
      
      {/* TOP SECURE BANNER */}
      <div className="w-full bg-slate-900 text-white py-3.5 px-6 border-b border-slate-800 flex flex-wrap justify-between items-center gap-4 text-xs md:text-sm font-semibold tracking-normal">
        <div className="flex items-center gap-2.5">
          <span className="w-2.5 h-2.5 bg-red-600 rounded-full" />
          <span>Active Registry Directory • Real-time Valuation Indicators</span>
        </div>
        <div className="flex items-center gap-6 text-slate-300">
          <span className="hidden lg:inline">SECURE MULTI-PLATFORM ESCROW INSTRUCTIONS INTEGRATED</span>
          <button 
            onClick={openVerificationModal}
            className="text-red-400 hover:text-white transition-colors duration-200 uppercase tracking-wide cursor-pointer font-bold bg-transparent border-none py-1"
          >
            VERIFY CONTACT KEY
          </button>
        </div>
      </div>

      {/* HEADER NAVIGATION */}
      <header className="w-full bg-white border-b border-slate-200 py-6 px-6 shadow-sm">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-6">
          <Link to="/" className="flex items-center gap-3 text-slate-900 font-bold text-3xl tracking-tight select-none">
            <span>MUSETRAP</span>
            <span className="text-xs font-bold uppercase bg-slate-100 border border-slate-300 px-3 py-1 ml-1 rounded">REGISTRY</span>
          </Link>
          <nav className="flex flex-wrap justify-center items-center gap-2 sm:gap-6 text-sm md:text-base font-bold text-slate-600">
            <Link to="/" className="px-3.5 py-2 hover:text-slate-900 transition-colors">HOME</Link>
            <Link to="/registry" className="px-3.5 py-2 text-red-600 border-b-2 border-red-600">REGISTRY</Link>
            <Link to="/faq" className="px-3.5 py-2 hover:text-slate-900 transition-colors">FAQ</Link>
            <Link to="/terms" className="px-3.5 py-2 hover:text-slate-900 transition-colors">TERMS</Link>
            <Link to="/privacy" className="px-3.5 py-2 hover:text-slate-900 transition-colors">PRIVACY</Link>
          </nav>
        </div>
      </header>

      {/* MAIN LAYOUT CONTAINER */}
      <main className="flex-1 w-full max-w-5xl mx-auto px-6 py-12 md:py-16 space-y-12">
        
        {/* TOP TITLE */}
        <div className="space-y-4 border-b border-slate-200 pb-8">
          <span className="text-xs font-bold uppercase tracking-wider text-red-600 block">MUSETRAP CO. DIRECTORY</span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900">
            THE <span className="text-red-600 italic font-medium">REGISTRY</span> COLLECTION
          </h1>
          <p className="text-slate-600 text-sm sm:text-base md:text-lg max-w-3xl leading-relaxed">
            Filter and sort our portfolio directory of premium digital assets. Hand-curated, unencumbered exact match .com properties designed for global brands.
          </p>
        </div>

        {/* SEARCH & FILTERS BAR */}
        <section className="bg-white border border-slate-200 p-6 space-y-6 shadow-sm rounded-lg">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                        {/* Search Input */}
            <div className="md:col-span-7 relative">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Search size={16} />
              </span>
              <input 
                type="text"
                placeholder="Search domain names, niches, category..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-300 rounded text-sm font-medium text-slate-900 placeholder-slate-400 focus:outline-none focus:border-red-600 transition-colors shadow-inner"
              />
            </div>

            {/* Filter by Valuation Tier */}
            <div className="md:col-span-5 flex items-center gap-3 bg-slate-50 border border-slate-200 px-4 py-2.5 rounded shadow-inner">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5 shrink-0">
                <Filter size={14} className="text-red-600" /> TIER:
              </span>
              <div className="flex gap-1.5 overflow-x-auto w-full no-scrollbar py-0.5 text-xs font-bold uppercase">
                {['All', 'Exact Match', 'Premium', 'High-Value'].map((tier) => (
                  <button
                    key={tier}
                    onClick={() => setSelectedTier(tier)}
                    className={`px-3 py-1.5 transition-all border rounded shrink-0 cursor-pointer ${
                      selectedTier === tier 
                        ? 'bg-red-600 text-white border-red-650' 
                        : 'bg-white hover:bg-slate-100 text-slate-600 border-slate-350'
                    }`}
                  >
                    {tier}
                  </button>
                ))}
              </div>
            </div>

          </div>

          <div className="flex justify-between items-center text-xs sm:text-sm font-bold text-slate-500 border-t border-slate-100 pt-4">
            <span>SHOWING {filteredAndSortedDomains.length} OF {domains.length} TOTAL ASSETS</span>
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="text-red-600 hover:underline font-bold"
              >
                CLEAR FILTER ×
              </button>
            )}
          </div>
        </section>

        {/* DOMAIN ASSETS GRID */}
        {filteredAndSortedDomains.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredAndSortedDomains.map((domain, index) => {
              const domainDirectLink = `https://${domain.name}`;
              return (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: Math.min(index * 0.04, 0.4) }}
                  key={domain.name} 
                  className="bg-white border border-slate-200 p-6 rounded-lg flex flex-col justify-between transition-all duration-300 hover:border-red-600/50 hover:shadow-md"
                >
                  <div className="space-y-4">
                    <div className="flex justify-between items-center gap-4">
                      <span className="text-xs font-bold text-red-750 bg-red-50 border border-red-200 px-3 py-1 rounded">
                        {domain.valuationTier}
                      </span>
                      <span className="text-xs text-slate-500 font-bold uppercase tracking-wider">
                        {domain.status}
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <h4 className="text-xl sm:text-2xl font-bold text-slate-900 break-all tracking-tight hover:text-red-600 transition-colors flex items-center justify-between">
                        <a 
                          href={domainDirectLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          referrerPolicy="no-referrer"
                          className="hover:underline"
                        >
                          {domain.name}
                        </a>
                        <Globe size={16} className="text-slate-300" />
                      </h4>
                      <p className="text-xs sm:text-sm italic text-slate-500 font-semibold">
                        {domain.category}
                      </p>
                    </div>

                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed min-h-[60px]">
                      {domain.description}
                    </p>

                    <div className="text-xs sm:text-sm text-slate-600 border-t border-slate-100 pt-3 flex items-start gap-2">
                      <span className="font-bold text-slate-400 shrink-0">Niche:</span>
                      <span className="leading-relaxed">{domain.niche}</span>
                    </div>
                  </div>

                  <div className="border-t border-slate-100 pt-4 mt-6">
                    <div className="pt-1 flex gap-2">
                      <a 
                        href={domainDirectLink}
                        target="_blank"
                        referrerPolicy="no-referrer"
                        rel="noopener noreferrer"
                        className="flex-1 bg-slate-900 text-white hover:bg-red-600 text-center text-xs font-bold uppercase tracking-wide py-3.5 transition-colors duration-200 flex items-center justify-center gap-1.5 rounded shadow"
                      >
                        <span>Visit Domain</span>
                        <ExternalLink size={12} />
                      </a>
                      <button 
                        onClick={openVerificationModal}
                        className="p-3 bg-slate-50 border border-slate-300 hover:border-red-600 hover:bg-red-50 text-slate-700 hover:text-red-600 transition-all cursor-pointer flex items-center justify-center rounded"
                        title="Inquire details"
                      >
                        <Mail size={16} />
                      </button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-20 bg-white border border-slate-200 space-y-4 rounded-lg">
            <span className="text-sm font-bold text-slate-500 block">NO DIGITAL ASSETS MATCH YOUR QUERY</span>
            <button 
              onClick={() => { setSearchQuery(''); setSelectedTier('All'); }}
              className="bg-slate-900 text-white px-6 py-3 text-xs font-bold uppercase tracking-wider hover:bg-red-600 transition-colors rounded shadow"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* BOTTOM INFORMATIONAL SECTION */}
        <section className="bg-white border border-slate-200 p-8 md:p-12 relative overflow-hidden rounded-lg shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-8 space-y-4 text-left">
              <span className="text-xs font-bold uppercase tracking-wider text-red-600 block">
                Standard Real Estate Processes
              </span>
              <h3 className="text-2xl md:text-3xl font-extrabold uppercase text-slate-900">
                Protected Registrar Clearances
              </h3>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Every domain is monitored hourly. To begin a transfer push, we issue secured ICANN Registry Authorization Codes to matching buyers. We operate under stringent privacy protections.
              </p>
              <div className="flex items-start gap-3 text-xs sm:text-sm text-slate-600 leading-relaxed bg-slate-50 p-4 border border-slate-100 rounded">
                <Info size={18} className="text-red-600 shrink-0 mt-0.5" />
                <span>
                  <strong>Independent Escrow Options:</strong> You may request Escrow.com or DAN.com integration directly. Contact our administrative clearing desk for instant secure setups.
                </span>
              </div>
            </div>

            <div className="md:col-span-4 bg-slate-50 border border-slate-200 p-6 md:p-8 flex flex-col items-center justify-center text-center space-y-5 rounded">
              <div className="w-12 h-12 bg-red-50 border border-red-200 rounded-full flex items-center justify-center text-red-600">
                <ShieldCheck size={20} />
              </div>
              <div className="space-y-1.5">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-widest block">Brokers Vault</span>
                <span className="text-sm font-bold text-slate-900 uppercase tracking-wider block">Verify to contact</span>
              </div>
              <button 
                onClick={openVerificationModal}
                className="w-full text-center bg-slate-900 hover:bg-red-600 text-white text-xs uppercase font-bold tracking-wide py-4 transition-colors duration-200 cursor-pointer rounded shadow"
              >
                Inquire registry
              </button>
            </div>
          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="w-full bg-white border-t border-slate-200 py-10 px-6">
        <div className="max-w-5xl mx-auto space-y-6">
          
          {/* Main Footer Links & Brand Bar */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-slate-550 font-semibold text-xs sm:text-sm">
            <div className="flex items-center gap-3">
              <Link to="/" className="text-slate-900 font-extrabold text-xl hover:text-red-600 transition-all duration-200 uppercase">M</Link>
              <span>© {new Date().getFullYear()} MUSETRAP CO.</span>
            </div>
            
            <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 text-xs uppercase text-slate-600">
              <Link to="/sitemap" className="hover:text-red-600 transition-colors">SITEMAP</Link>
              <span className="text-slate-200">/</span>
              <Link to="/sitemap.xml" className="hover:text-red-600 transition-colors">SITEMAP.XML</Link>
              <span className="text-slate-200">/</span>
              <Link to="/robots" className="hover:text-red-600 transition-colors">ROBOTS RULES</Link>
              <span className="text-slate-200">/</span>
              <Link to="/robots.txt" className="hover:text-red-600 transition-colors">ROBOTS.TXT</Link>
              <span className="text-slate-200">/</span>
              <Link to="/faq" className="hover:text-red-600 transition-colors">FAQ</Link>
              <span className="text-slate-200">/</span>
              <Link to="/terms" className="hover:text-red-600 transition-colors">TERMS</Link>
              <span className="text-slate-200">/</span>
              <Link to="/privacy" className="hover:text-red-600 transition-colors">PRIVACY</Link>
              <span className="text-slate-300">|</span>
              <button 
                onClick={openVerificationModal} 
                className="hover:text-red-600 transition-colors uppercase cursor-pointer text-xs font-bold bg-transparent border-none p-0 text-slate-705"
              >
                CONTACT OWNER
              </button>
            </div>
          </div>

          {/* FEELIZE AI PROMOTIONAL BUBBLE AT THE VERY BOTTOM */}
          <div className="flex justify-center pt-6 border-t border-slate-100">
            <a 
              href="https://feelize.com/start" 
              target="_blank" 
              rel="noopener noreferrer" 
              referrerPolicy="no-referrer"
              className="inline-flex items-center gap-x-3 px-5 py-2 bg-slate-50 hover:bg-slate-100 border border-slate-200 hover:border-red-600/40 rounded-full transition-all duration-200 text-center shadow-sm group cursor-pointer"
            >
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse" />
                <span className="text-xs font-bold text-slate-800">Website Created with Feelize AI</span>
              </div>
              <span className="text-slate-300">|</span>
              <span className="text-[11px] font-extrabold text-slate-500 group-hover:text-red-600 uppercase tracking-wider transition-colors">
                Start yours free →
              </span>
            </a>
          </div>

        </div>
      </footer>



      {/* VERIFICATION MODAL PORTAL */}
      {isVerificationOpen && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white border border-slate-300 max-w-sm w-full p-6 md:p-8 relative shadow-2xl animate-fade-in text-slate-900 rounded-lg">
            <button 
              onClick={() => setIsVerificationOpen(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-red-600 text-xs font-bold uppercase tracking-wide cursor-pointer border border-slate-200 px-3 py-1.5 bg-white hover:bg-slate-50 rounded"
            >
              Close ×
            </button>

            <div className="space-y-6">
              <div className="space-y-2">
                <span className="text-xs font-bold uppercase tracking-wider text-red-600 block">
                  Security Access
                </span>
                <h3 className="text-xl md:text-2xl font-extrabold uppercase text-slate-900 tracking-tight">
                  Solve to Reveal Contact
                </h3>
              </div>

              <p className="text-slate-600 text-sm leading-relaxed">
                Due to persistent crawl-bots scraping public data, we restrict plain-text email exposure. Please calculate this basic dynamic verification equation to unlock our inbox address.
              </p>

              {!isVerified ? (
                <div className="space-y-4 bg-slate-50 p-5 border border-slate-200 rounded">
                  <div className="flex justify-between items-center bg-white border border-slate-200 p-3.5 rounded animate-pulse">
                    <span className="text-xs text-slate-500 uppercase tracking-widest font-extrabold">Equation:</span>
                    <span className="text-base font-bold text-slate-950">
                      {mathProblem.num1} + {mathProblem.num2} = ?
                    </span>
                  </div>

                  <div className="space-y-2">
                    <input 
                      type="text"
                      pattern="[0-9]*"
                      inputMode="numeric"
                      placeholder="Calculate result..."
                      value={userAnswer}
                      onChange={(e) => {
                        setUserAnswer(e.target.value);
                        setVerificationError(false);
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          handleVerifyAnswer();
                        }
                      }}
                      className="w-full bg-white border border-slate-300 px-4 py-3 text-sm text-center font-bold focus:outline-none focus:border-red-600 rounded"
                    />
                    {verificationError && (
                      <p className="text-red-600 text-xs text-center font-bold">
                        Calculated incorrectly. Please try again.
                      </p>
                    )}
                  </div>

                  <button
                    onClick={handleVerifyAnswer}
                    className="w-full bg-slate-900 hover:bg-red-600 text-white text-sm font-bold uppercase tracking-wide py-3.5 transition-colors duration-200 cursor-pointer rounded"
                  >
                    Verify & Reveal Email
                  </button>
                </div>
              ) : (
                <div className="space-y-5 bg-emerald-50 p-5 border border-emerald-200 text-center rounded">
                  <div className="flex justify-center mb-1">
                    <span className="text-xs font-bold text-emerald-700 bg-emerald-100 border border-emerald-200 px-3 py-1 flex items-center gap-1.5 rounded-full">
                      <CheckCircle2 size={12} className="text-emerald-600 animate-pulse" /> Verified Human
                    </span>
                  </div>

                  <div className="space-y-1 bg-white border border-emerald-300 p-4 rounded shadow-sm">
                    <span className="text-xs font-bold text-slate-500 uppercase tracking-wide block font-sans">Primary Contact Address</span>
                    <span className="text-base sm:text-lg font-bold text-red-600 select-all block py-1 font-sans">
                      {contactEmail}
                    </span>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed max-w-xs mx-auto">
                    Transfer inquiries are generally processed within 12 business hours. Simply tap to copy or launch below.
                  </p>

                  <a 
                    href={`mailto:${contactEmail}?subject=Domain%20Portfolio%20Acquisition%20Inquiry`}
                    className="w-full inline-block bg-slate-900 hover:bg-red-600 text-white text-center text-sm font-bold uppercase tracking-wide py-3.5 transition-colors duration-200 rounded"
                  >
                    Launch Email Client
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
