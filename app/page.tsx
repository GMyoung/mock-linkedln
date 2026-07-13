"use client";

import Image from "next/image";
import {
  Bell,
  Bookmark,
  BriefcaseBusiness,
  CalendarDays,
  ChevronDown,
  ChevronRight,
  CircleHelp,
  Clapperboard,
  Ellipsis,
  FileText,
  Gamepad2,
  Grid3X3,
  Home,
  ImageIcon,
  Lightbulb,
  MessageSquare,
  MoreHorizontal,
  Newspaper,
  PenLine,
  Plus,
  Search,
  Send,
  Settings,
  ThumbsUp,
  UsersRound,
  Video,
  X,
} from "lucide-react";
import { FormEvent, ReactNode, useState } from "react";

const AVATAR = "/images/harvey-avatar.jpg";

type PostProps = {
  author: string;
  avatar: string;
  subtitle: string;
  time: string;
  text: string;
  likes: number;
  comments: number;
  reposts?: number;
  suggested?: boolean;
  followable?: boolean;
  children?: ReactNode;
};

function Header() {
  return (
    <header className="topbar">
      <div className="topbarInner">
        <a className="brand" href="#top" aria-label="LinkedIn home">
          in
        </a>
        <label className="searchBox">
          <Search size={16} aria-hidden="true" />
          <input aria-label="Search" placeholder="Search" />
        </label>
        <nav className="primaryNav" aria-label="Primary navigation">
          <a className="navItem active" href="#top">
            <Home size={22} fill="currentColor" />
            <span>Home</span>
          </a>
          <a className="navItem" href="#network">
            <UsersRound size={22} />
            <span>My Network</span>
          </a>
          <a className="navItem" href="#jobs">
            <BriefcaseBusiness size={22} />
            <span>Jobs</span>
          </a>
          <a className="navItem" href="#messaging">
            <MessageSquare size={22} fill="currentColor" />
            <span>Messaging</span>
          </a>
          <a className="navItem" href="#notifications">
            <span className="navIconWithBadge">
              <Bell size={22} fill="currentColor" />
              <b>3</b>
            </span>
            <span>Notifications</span>
          </a>
          <button className="navItem profileNav" type="button">
            <Image src={AVATAR} alt="Harvey" width={24} height={24} />
            <span>Me <ChevronDown size={12} /></span>
          </button>
          <button className="navItem businessNav" type="button">
            <Grid3X3 size={22} />
            <span>For Business <ChevronDown size={12} /></span>
          </button>
          <a className="premiumLink" href="#premium">
            Try Premium for $0
          </a>
        </nav>
      </div>
    </header>
  );
}

function LeftSidebar() {
  return (
    <aside className="leftRail" aria-label="Profile shortcuts">
      <section className="card profileCard">
        <div className="profileCover" />
        <Image className="profileAvatar" src={AVATAR} alt="Harvey Yang" width={76} height={76} priority />
        <div className="profileCopy">
          <h1>Harvey yang <span className="verified">✓</span></h1>
          <p>Current: UC graduate student, CS major from Rose-Hulman — New Hobbies: finance</p>
          <span className="location">Rose-Hulman Institute of Technology</span>
        </div>
      </section>

      <section className="card premiumPrompt" id="premium">
        <p>Get exclusive tools, connections with leaders, and more</p>
        <a href="#premium"><span className="goldSquare" /> Try Premium for $0</a>
      </section>

      <section className="card metricsCard">
        <a href="#views"><span>Profile viewers</span><b>33</b></a>
        <a href="#impressions"><span>Post impressions</span><b>162</b></a>
      </section>

      <section className="card shortcutCard">
        <a href="#saved"><Bookmark size={16} fill="currentColor" /> Saved items</a>
        <a href="#groups"><UsersRound size={16} fill="currentColor" /> Groups</a>
        <a href="#newsletters"><Newspaper size={16} /> Newsletters</a>
        <a href="#events"><CalendarDays size={16} /> Events</a>
      </section>
    </aside>
  );
}

function Composer({ onOpen }: { onOpen: () => void }) {
  return (
    <section className="card composer" aria-label="Create a post">
      <div className="composerTop">
        <Image src={AVATAR} alt="Harvey" width={48} height={48} />
        <button onClick={onOpen} type="button">Start a post</button>
      </div>
      <div className="composerActions">
        <button type="button" onClick={onOpen}><Video size={20} color="#378fe9" /> Video</button>
        <button type="button" onClick={onOpen}><ImageIcon size={20} color="#5f9b41" /> Photo</button>
        <button type="button" onClick={onOpen}><FileText size={20} color="#e16745" /> Write article</button>
      </div>
    </section>
  );
}

function SortBar() {
  return (
    <button className="sortBar" type="button">
      <span />
      <small>Sort by:</small> Top <ChevronDown size={13} />
    </button>
  );
}

function Reactions({ count }: { count: number }) {
  return (
    <span className="reactionSummary">
      <i>👍</i><i>💡</i><i>❤️</i>{count.toLocaleString()}
    </span>
  );
}

function Post({
  author,
  avatar,
  subtitle,
  time,
  text,
  likes,
  comments,
  reposts = 4,
  suggested,
  followable = true,
  children,
}: PostProps) {
  const [liked, setLiked] = useState(false);
  const [following, setFollowing] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [commenting, setCommenting] = useState(false);

  return (
    <article className="card postCard">
      {suggested && (
        <div className="suggestedLine">
          <span>Suggested</span>
          <button type="button" aria-label="Dismiss suggestion"><X size={17} /></button>
        </div>
      )}
      <div className="postHeader">
        <Image src={avatar} alt="" width={48} height={48} />
        <div className="postIdentity">
          <h2>{author} <span>• {followable ? "2nd" : "1st"}</span></h2>
          <p>{subtitle}</p>
          <p>{time} • <span aria-label="Visible to anyone">◉</span></p>
        </div>
        {followable && (
          <button className="followButton" onClick={() => setFollowing(!following)} type="button">
            {following ? "Following" : <><Plus size={18} /> Follow</>}
          </button>
        )}
        <button className="iconButton" type="button" aria-label="More post actions"><MoreHorizontal size={21} /></button>
      </div>
      <div className="postText">
        <p className={expanded ? "expanded" : "clamped"}>{text}</p>
        {text.length > 160 && <button onClick={() => setExpanded(!expanded)} type="button">{expanded ? "less" : "…more"}</button>}
        <a href="#topic">#AI <span>DeepL</span> #career</a>
      </div>
      {children}
      <div className="engagementRow">
        <Reactions count={likes + (liked ? 1 : 0)} />
        <span>{comments} comments · {reposts} reposts</span>
      </div>
      <div className="postActions">
        <button className={liked ? "liked" : ""} onClick={() => setLiked(!liked)} type="button">
          <ThumbsUp size={20} fill={liked ? "currentColor" : "none"} /> Like
        </button>
        <button onClick={() => setCommenting(!commenting)} type="button"><MessageSquare size={20} /> Comment</button>
        <button type="button"><Send size={20} /> Send</button>
      </div>
      {commenting && (
        <div className="commentBox">
          <Image src={AVATAR} alt="" width={32} height={32} />
          <input autoFocus aria-label="Add a comment" placeholder="Add a comment…" />
        </div>
      )}
    </article>
  );
}

function OpenAIMedia() {
  return (
    <div className="openaiMedia" role="img" aria-label="Abstract blue OpenAI announcement graphic">
      <div className="glow one" /><div className="glow two" /><div className="glow three" />
      <strong>OpenAI</strong>
    </div>
  );
}

function PlatinumMedia() {
  return (
    <div className="platinumMedia">
      <Image src="/images/hands.jpg" alt="Hands against a dark background" fill sizes="555px" />
      <div className="platinumShade" />
      <div className="platinumLogo">AMERICAN EXPRESS</div>
      <div className="platinumHeadline">MOVE, STRETCH,<br />AND GROW WITH THE<br /><b>$300 LIFESTYLE CREDIT</b></div>
      <div className="platinumFooter"><b>THERE&apos;S NOTHING LIKE PLATINUM.</b><span>Explore premium benefits built around your life.</span></div>
    </div>
  );
}

function TaxMedia() {
  return (
    <div className="taxMedia">
      <p className="taxEyebrow">THE STORYLOCK TAX:</p>
      <strong>$400K–$900K/YR</strong>
      <p>unquantified cost for the median<br />founder-led company at $8M ARR.</p>
      <div className="taxComparison">
        <span>Founder-dependent: 3–4x EBITDA.</span>
        <div className="barRow"><i className="bar dark" /><b>→</b><em>THE<br />MULTIPLE GAP.</em></div>
        <span>Team-sellable: 7–8x EBITDA.</span>
        <i className="bar purple" />
      </div>
      <small>Comment CALCULATE for your number.</small>
    </div>
  );
}

function MechanizeMedia() {
  return (
    <div className="mechanizeMedia">
      <Settings className="gear" size={210} strokeWidth={3.5} />
      <div className="mechanizeLine">Better than AI?<br /><b>Prove it.</b></div>
      <div className="mechanizeRole">Junior SWE<br /><b>$300K/year</b><br />San Francisco, CA<br />⚙ Mechanize</div>
    </div>
  );
}

function LaundryMedia() {
  return (
    <div className="laundryMedia">
      <Image src="/images/laundromat.jpg" alt="Woman at a laundromat" fill sizes="555px" />
    </div>
  );
}

function RightSidebar() {
  const news = [
    ["Super Bowl champions Seattle Seahawks to be sold for $9.6B", "2h ago · 15,607 readers"],
    ["‘Moana’ flexes at the box office with $430M opening", "2h ago · 12,640 readers"],
    ["Record labor shortage may pose larger threat than AI", "3h ago · 12,169 readers"],
    ["Oil prices jump as US and Iran fight over Strait of Hormuz", "27m ago · 7,081 readers"],
  ];
  return (
    <aside className="rightRail">
      <section className="card newsCard">
        <div className="railTitle"><h2>LinkedIn News</h2><CircleHelp size={16} fill="currentColor" /></div>
        <h3>Top stories</h3>
        {news.map(([title, meta]) => <a href="#news" key={title}><b>{title}</b><span>{meta}</span></a>)}
        <button type="button">Show all news <ChevronRight size={14} /></button>
      </section>

      <section className="card puzzleCard">
        <div className="railTitle"><h2>Today&apos;s puzzles</h2></div>
        <a href="#puzzle"><i className="puzzleIcon zip">W</i><span><b>Zip <small>#438</small></b><em>Complete the path</em></span><ChevronRight size={16} /></a>
        <a href="#puzzle"><i className="puzzleIcon tango">T</i><span><b>Tango <small>#399</small></b><em>Harmonize the grid</em></span><ChevronRight size={16} /></a>
        <a href="#puzzle"><i className="puzzleIcon queens">Q</i><span><b>Queens <small>#553</small></b><em>Crown each region</em></span><ChevronRight size={16} /></a>
        <a href="#puzzle"><i className="puzzleIcon mini">M</i><span><b>Mini Sudoku <small>#336</small></b><em>Find the hidden digits</em></span><ChevronRight size={16} /></a>
        <button type="button">Show more <ChevronDown size={14} /></button>
      </section>

      <section className="card promotedCard">
        <div className="promotedTop"><span>Promoted</span><MoreHorizontal size={17} /></div>
        <div className="promotedLogo">ExxonMobil</div>
        <h3>ExxonMobil Giving</h3>
        <p>Purpose-driven giving transforms communities.</p>
        <small>Follow us</small>
        <button type="button">Follow</button>
      </section>

      <footer className="footerLinks">
        <a href="#about">About</a><a href="#accessibility">Accessibility</a><a href="#help">Help Center</a>
        <a href="#privacy">Privacy & Terms</a><a href="#ad">Ad Choices</a><a href="#advertising">Advertising</a>
        <a href="#business">Business Services</a><a href="#app">Get the LinkedIn app</a><a href="#more">More</a>
        <p><span className="miniBrand">Linked</span><b>in</b> LinkedIn Corporation © 2026</p>
      </footer>
    </aside>
  );
}

function PremiumBanner() {
  return (
    <section className="card premiumBanner">
      <div className="premiumPeople">
        <Image src="/images/person-2.jpg" alt="" width={44} height={44} />
        <Image src="/images/person-3.jpg" alt="" width={44} height={44} />
        <Image src="/images/person-1.jpg" alt="" width={44} height={44} />
      </div>
      <div><b>Change your career</b><span>Harvey, unlock Premium tools to accelerate your job search.</span></div>
      <button type="button">Try for $0</button>
    </section>
  );
}

function CreatePostModal({ onClose, onPublish }: { onClose: () => void; onPublish: (value: string) => void }) {
  const [value, setValue] = useState("");
  function submit(event: FormEvent) {
    event.preventDefault();
    if (value.trim()) onPublish(value.trim());
  }
  return (
    <div className="modalBackdrop" role="presentation" onMouseDown={onClose}>
      <form className="postModal" onSubmit={submit} onMouseDown={(event) => event.stopPropagation()}>
        <header><h2>Create a post</h2><button type="button" onClick={onClose} aria-label="Close"><X /></button></header>
        <div className="modalIdentity"><Image src={AVATAR} alt="Harvey" width={48} height={48} /><div><b>Harvey yang</b><button type="button">Anyone <ChevronDown size={13} /></button></div></div>
        <textarea autoFocus value={value} onChange={(event) => setValue(event.target.value)} placeholder="What do you want to talk about?" />
        <div className="modalTools"><button type="button" aria-label="Add photo"><ImageIcon /></button><button type="button" aria-label="Add video"><Clapperboard /></button><button type="button" aria-label="Celebrate"><Lightbulb /></button><button type="submit" disabled={!value.trim()}>Post</button></div>
      </form>
    </div>
  );
}

function MessagingDock() {
  const [open, setOpen] = useState(false);
  return (
    <>
      {open && (
        <section className="messagePanel" aria-label="Messaging panel">
          <label><Search size={16} /><input placeholder="Search messages" /></label>
          <div className="emptyMessages"><MessageSquare size={42} /><b>No new messages</b><span>Start a conversation with your network.</span></div>
        </section>
      )}
      <button className="messagingDock" id="messaging" type="button" onClick={() => setOpen(!open)} aria-expanded={open}>
        <Image src={AVATAR} alt="" width={30} height={30} />
        <b>Messaging</b><span><Ellipsis size={18} /><PenLine size={17} /><ChevronDown className={open ? "rotated" : ""} size={17} /></span>
      </button>
    </>
  );
}

export default function HomePage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [publishedPost, setPublishedPost] = useState("");
  return (
    <>
      <Header />
      <main className="pageShell" id="top">
        <LeftSidebar />
        <div className="feedColumn">
          <Composer onOpen={() => setModalOpen(true)} />
          <SortBar />
          {publishedPost && (
            <Post author="Harvey yang" avatar={AVATAR} subtitle="Computer Science graduate student" time="now" text={publishedPost} likes={0} comments={0} followable={false} />
          )}
          <Post suggested author="Sachin Sivakumar" avatar="/images/person-3.jpg" subtitle="Member of Technical Staff @ OpenAI | KPC World Finalist" time="3rd · 2h" text="We're incredibly excited to share that I've joined OpenAI as a Member of Technical Staff. It feels surreal to learn from the people building what's next." likes={344} comments={24} reposts={7}>
            <OpenAIMedia />
          </Post>
          <Post author="American Express" avatar="/images/person-1.jpg" subtitle="Financial services" time="Promoted" text="Upgrade your weekend wear with a lifestyle credit. There's nothing like Platinum." likes={293} comments={19} reposts={8} followable={false}>
            <PlatinumMedia />
            <div className="adCaption"><div><b>$300 Lifestyle Credit</b><span>americanexpress.com</span></div><button type="button">Learn more</button></div>
          </Post>
          <Post suggested author="Christopher Rubin" avatar="/images/person-2.jpg" subtitle="Your team can't sell the way you can. That's StoryLock." time="3rd · 1h" text="I built a calculator that shows founder-led B2B companies exactly what the story trapped in their head costs them every year." likes={7} comments={3} reposts={3}>
            <TaxMedia />
          </Post>
          <Post author="Michael Seymour" avatar="/images/person-3.jpg" subtitle="Marketing Leader | Strategy Advisor | GTM Engineering" time="1st · 12h" text="AI tip of the day: Review sites aren't just for social proof, they're also a goldmine for customer research." likes={9} comments={2} followable={false} />
          <Post author="Mechanize, Inc." avatar="/images/person-1.jpg" subtitle="24,010 followers" time="Promoted" text="We're hiring Junior Software Engineers. Think you're better than AI? Prove it." likes={586} comments={65} reposts={9} followable={false}>
            <MechanizeMedia />
          </Post>
          <PremiumBanner />
          <Post suggested author="Orbit Media Studios" avatar="/images/person-2.jpg" subtitle="Andy Crestodina likes this" time="2d" text="We analyzed 500,000+ AI crawl requests across 74 B2B websites to find out which pages AI actually visits and which ones it sends people to." likes={7} comments={2} reposts={4}>
            <div className="articlePreview"><div className="miniChart"><i /><i /><i /><i /></div><div><b>AI Crawls vs. AI Traffic: What 590K+ Requests Reveal</b><span>orbitmedia.com</span></div></div>
          </Post>
          <Post suggested author="Codie A. Sanchez" avatar="/images/person-1.jpg" subtitle="Investing millions in Main St businesses & teaching you how to" time="3rd · 5h" text="This mom is on track to make $250,000 this year. Her name is Erin — and she built a neighborhood laundry business customers love." likes={329} comments={140} reposts={7}>
            <LaundryMedia />
            <div className="commentPreview"><Image src="/images/person-2.jpg" alt="" width={34} height={34} /><p><b>Chris Donnelly</b> · Following<br /><span>Good reminder that buying a business isn't about finding a perfect asset. It's about seeing opportunities others miss.</span></p></div>
          </Post>
        </div>
        <RightSidebar />
      </main>
      <MessagingDock />
      {modalOpen && <CreatePostModal onClose={() => setModalOpen(false)} onPublish={(value) => { setPublishedPost(value); setModalOpen(false); }} />}
    </>
  );
}
