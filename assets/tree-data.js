const PEOPLE = [
  // === GENERATION 0 ===
  {
    id: 'mercurio_vizzone', name: 'Mercurio Vizzone', dates: '? – Jun 1923',
    branch: 'vizzone', conf: 'lead', gen: 0, x: 40, y: 50,
    shortRole: '1923 Camden Lead',
    role: 'Earliest Camden Vizzone Lead (Possible Father/Uncle of Dominick)',
    places: 'Camden City, Camden Co., NJ',
    parents: [], spouses: [], children: [],
    notes: 'Died June 1923 in Camden City — proves a Vizzone presence in Camden 27 years before the 1950 Census. Exact relationship to Dominick Vizzone is not yet proven; ordering his June 1923 NJ death certificate is a top paternal next step.',
    sources: ['NJ Death Index 1920–1924, Reel 06, p. n129 (Camden City, June 1923).']
  },
  {
    id: 'joseph_cinaglia', name: 'Joseph Cinaglia', dates: 'Mar 19, 1884 – Apr 1964',
    branch: 'cinaglia', conf: 'primary', gen: 0, x: 480, y: 50,
    shortRole: 'Maternal Grandfather',
    role: 'Maternal Grandfather of Tony Vizzone',
    places: 'Italy → Pittsburgh, PA (1924) → Camden, NJ (1950)',
    parents: [], spouses: ['frances_manato'], children: ['mafalda_cinaglia', 'leo_cinaglia', 'howard_cinaglia', 'lillian_troto', 'eleanor_cinaglia'],
    notes: 'Immigrated from Italy; naturalized U.S. citizen. Lived in Pittsburgh, PA when son Leo was born (May 1924), later settled in Camden, NJ. Enumerated at age 66 in April 1950 living with daughter Mafalda and son-in-law Dominick Vizzone at 812 S. 3rd St., Camden (recorded as "Cinello, Joseph", separated, unable to work).',
    sources: ['1950 U.S. Census, Camden City, ED 24-48, Sheet 3, Line 6.', 'NJ Death Index 1964 A–F, p. n171, File No. 16796 (Camden City, Apr 1964) & SSDI (DOB Mar 19, 1884).', 'Leo Cinaglia Obituary (The Daily Journal, Aug 2015).']
  },
  {
    id: 'frances_manato', name: 'Frances (Manato) Cinaglia', dates: '? – 1931',
    branch: 'cinaglia', conf: 'obit', gen: 0, x: 700, y: 50,
    shortRole: 'Maternal Grandmother',
    role: 'Maternal Grandmother of Tony Vizzone',
    places: 'Pittsburgh, PA → Camden, NJ',
    parents: [], spouses: ['joseph_cinaglia'], children: ['mafalda_cinaglia', 'leo_cinaglia', 'howard_cinaglia', 'lillian_troto', 'eleanor_cinaglia'],
    notes: 'Maiden name Manato (from Leo Cinaglia biographical/obituary accounts). Passed away in 1931 when her children were young; several children subsequently spent time at St. Michael’s Orphanage in Hopewell, NJ during the 1930s.',
    sources: ['Leo Cinaglia Obituary (Aug 2015) & St. Michael’s Orphanage biographical references.']
  },
  {
    id: 'joseph_quaranto', name: 'Joseph Quaranto', dates: 'ca. 1875–1876 – 1940/50',
    branch: 'quaranto', conf: 'primary', gen: 0, x: 1120, y: 50,
    shortRole: 'Quaranto Patriarch',
    role: 'Father of Luigi L. Quaranto (Tony’s Stepfather)',
    places: 'Italy → 226 Pine St., Camden, NJ',
    parents: [], spouses: ['anna_quaranto'], children: ['mary_quaranto', 'james_quaranto', 'margaret_fruggiero', 'luigi_quaranto', 'rose_quaranto', 'nettie_blachniak'],
    notes: 'Born in Italy ca. 1875–1876. Owned the family home at 226 Pine Street, Camden (Ward 5, valued at $9,600 in 1940), where he was informant for the 1940 Census (age 64, unable to work). Died between April 1940 and April 1950, when Anna was widowed.',
    sources: ['1940 U.S. Census, Camden City, Ward 5, ED 22-31, Sheet 4A, Line 33 (226 Pine St.).']
  },
  {
    id: 'anna_quaranto', name: 'Anna M. Quaranto', dates: 'ca. 1890–1891 – Oct 1961',
    branch: 'quaranto', conf: 'primary', gen: 0, x: 1340, y: 50,
    shortRole: 'Quaranto Matriarch',
    role: 'Mother of Luigi L. Quaranto (Tony’s Stepfather)',
    places: 'Italy → 226 Pine St., Camden, NJ',
    parents: [], spouses: ['joseph_quaranto'], children: ['mary_quaranto', 'james_quaranto', 'margaret_fruggiero', 'luigi_quaranto', 'rose_quaranto', 'nettie_blachniak'],
    notes: 'Born in Italy; worked as a laborer / food cleaner at a Camden soup factory (Campbell’s Soup) in both 1940 and 1950. Head of household at 226 Pine St. in 1950 (widowed). Died October 1961 in Camden City.',
    sources: ['1940 U.S. Census, Camden City, ED 22-31, Sheet 4A, Line 34.', '1950 U.S. Census, Camden City, ED 24-43, Sheet 6, Line 8.', 'NJ Death Index 1961 N–Z, File No. 44647 (Camden City, Oct 1961).']
  },

  // === GENERATION 1 ===
  {
    id: 'dominick_vizzone', name: 'Dominick Vizzone', dates: 'ca. 1911–1912 – ?',
    branch: 'vizzone', conf: 'primary', gen: 1, x: 120, y: 230,
    shortRole: 'Father · Barber',
    role: 'Father of Tony & Frances Vizzone',
    places: 'Italy → 812 S. 3rd St., Camden, NJ (1950)',
    parents: [], spouses: ['mafalda_cinaglia'], children: ['tony_vizzone', 'frances_vizzone'],
    notes: 'Born in Italy ca. 1911–1912; naturalized U.S. citizen. Self-employed barber owning his own barbershop in Camden in April 1950 (age 38, working 40 hrs/wk). Zero NJ Death Index entries (1950–1965) under Vizzone/Vizzoni/Visone and zero SSDI hits; Mafalda remarried under her maiden name in Dec 1951, suggesting divorce or departure from NJ/return to Italy.',
    sources: ['1950 U.S. Census, Camden City, ED 24-48, Sheet 3, Line 2 (812 S. 3rd St., cursive "Vizzone" visually verified).', 'User-confirmed father of Anthony Joseph "Tony" Vizzone.']
  },
  {
    id: 'mafalda_cinaglia', name: 'Mafalda F. (Cinaglia) Vizzone Quaranto', dates: 'May 17, 1920 – Sep 9, 1984',
    branch: 'immediate', conf: 'primary', gen: 1, x: 370, y: 230,
    shortRole: 'Mother · m. 1951',
    role: 'Mother of Tony Vizzone, Frances Vizzone & Half-Brother',
    places: 'New Jersey → 812 S. 3rd St., Camden (1950) → Cherry Hill, NJ (1984)',
    parents: ['joseph_cinaglia', 'frances_manato'], spouses: ['dominick_vizzone', 'luigi_quaranto'], children: ['tony_vizzone', 'frances_vizzone', 'louis_quaranto_jr'],
    notes: 'Married (1) Dominick Vizzone (ca. 1939; children Anthony "Tony" & Frances); married (2) Louis L. ("Luigi L.") Quaranti/Quaranto in December 1951 in Camden City (NJ Marriage File 41841). Died September 9, 1984, age 64, resident of Cherry Hill Township, Camden Co., NJ.',
    sources: ['1950 U.S. Census, Camden City, ED 24-48, Sheet 3, Line 3.', 'NJ Marriage Index 1951 Grooms L–Z, p. 184, File No. 41841 (Dec 1951, Camden City).', 'NJ Death Index 1984 M–R, p. 1189, Cert. No. 045464 (Sep 9, 1984, Cherry Hill).', 'SSDI (DOB May 17, 1920 – DOD Sep 1984).', 'Leo Cinaglia Obituary (Aug 2015).']
  },
  {
    id: 'luigi_quaranto', name: 'Luigi L. "Louis" Quaranto', dates: 'May 13, 1919 – Dec 26, 1988',
    branch: 'quaranto', conf: 'primary', gen: 1, x: 640, y: 230,
    shortRole: 'Stepfather · Camden PD',
    role: 'Stepfather of Tony Vizzone · 2nd Husband of Mafalda',
    places: '226 Pine St., Camden (1940–50) → Hi-Nella / Somerdale, NJ (1988)',
    parents: ['joseph_quaranto', 'anna_quaranto'], spouses: ['mafalda_cinaglia'], children: ['louis_quaranto_jr'],
    notes: 'Son of Joseph & Anna Quaranto of 226 Pine St., Camden (3 blocks from Mafalda’s 1950 address). Served as a Camden Police Patrolman (documented in Sept 24, 1957 Courier-Post & 1960s Camden PD Roster). Married Mafalda Cinaglia in Dec 1951 in Camden City. Died Dec 26, 1988, age 69, in Evesham Twp, resident of Hi-Nella Borough, Camden Co., NJ.',
    sources: ['1940 U.S. Census, Camden City, ED 22-31, Sheet 4A, Line 37 (age 20, matches May 13, 1919 DOB).', '1950 U.S. Census, Camden City, ED 24-43, Sheet 6, Line 10.', 'NJ Marriage Index 1951 Grooms L–Z, p. 184, File No. 41841.', 'NJ Death Index 1988 O–S, p. 961, File No. 0065759.', 'Camden Courier-Post (Sep 24, 1957) & 1960s Camden PD Roster.']
  },
  {
    id: 'leo_cinaglia', name: 'Leo Cinaglia', dates: 'May 10, 1924 – Aug 4, 2015',
    branch: 'cinaglia', conf: 'primary', gen: 1, x: 880, y: 230,
    shortRole: 'Maternal Uncle',
    role: 'Maternal Uncle of Tony Vizzone',
    places: 'Pittsburgh, PA → Camden / Hopewell → Vineland & Minotola, NJ',
    parents: ['joseph_cinaglia', 'frances_manato'], spouses: ['virginia_granato'], children: ['anthony_r_cinaglia', 'joseph_l_cinaglia', 'mary_capriotti', 'theresa_dell'],
    notes: 'WWII U.S. Army veteran. Longtime President of UFCW Local 56 and International Vice President. Married Virginia Granato in 1946 (68 years of marriage). Entombment at Sacred Heart Cemetery, Vineland. His 2015 obituary explicitly named his sister "Mafalda Quaranto".',
    sources: ['NJ Death Index 2001–2017, File No. 20150043396 (DOB May 10, 1924, Pittsburgh – DOD Aug 4, 2015).', 'The Daily Journal Obituary (Aug 7–10, 2015).']
  },
  {
    id: 'virginia_granato', name: 'Virginia (Granato) Cinaglia', dates: 'Nov 21, 1921 – Jan 16, 2015',
    branch: 'cinaglia', conf: 'primary', gen: 1, x: 1080, y: 230,
    shortRole: 'Aunt by Marriage',
    role: 'Aunt by Marriage (Wife of Leo Cinaglia)',
    places: 'Rossiter, PA → Vineland / Minotola, NJ',
    parents: [], spouses: ['leo_cinaglia'], children: ['anthony_r_cinaglia', 'joseph_l_cinaglia', 'mary_capriotti', 'theresa_dell'],
    notes: 'Married Leo Cinaglia in 1946; predeceased him by seven months in January 2015 at age 93.',
    sources: ['NJ Death Index 2001–2017, File No. 20150003516.', 'Leo Cinaglia Obituary (Aug 2015).']
  },
  {
    id: 'howard_cinaglia', name: 'Howard T. Cinaglia', dates: 'Dec 2, 1927 – Jun 3, 2015',
    branch: 'cinaglia', conf: 'obit', gen: 1, x: 1290, y: 230,
    shortRole: 'Maternal Uncle',
    role: 'Maternal Uncle of Tony Vizzone',
    places: 'NJ → Haddonfield, NJ → Sarasota / Bradenton, FL',
    parents: ['joseph_cinaglia', 'frances_manato'], spouses: ['helen_cinaglia'], children: ['david_cinaglia', 'andrea_cinaglia'],
    notes: 'U.S. Navy & U.S. Marine Corps veteran. Lived in Haddonfield, NJ before retiring to Bradenton/Sarasota, FL.',
    sources: ['Howard T. Cinaglia Obituary (Jun 2015, Sarasota/Bradenton, FL).', 'Leo Cinaglia Obituary (Aug 2015).']
  },
  {
    id: 'helen_cinaglia', name: 'Helen M. Cinaglia', dates: 'Feb 28, 1932 – Jan 25, 2002',
    branch: 'cinaglia', conf: 'obit', gen: 1, x: 1490, y: 230,
    shortRole: 'Aunt by Marriage',
    role: 'Aunt by Marriage (Wife of Howard T. Cinaglia)',
    places: 'Haddonfield, NJ → Bradenton, FL',
    parents: [], spouses: ['howard_cinaglia'], children: ['david_cinaglia', 'andrea_cinaglia'],
    notes: 'Wife of Howard T. Cinaglia; died January 25, 2002 in Bradenton, FL.',
    sources: ['SSDI (DOB Feb 28, 1932 – DOD Jan 25, 2002, Bradenton, FL).', 'Howard T. Cinaglia Obituary (2015).']
  },
  {
    id: 'lillian_troto', name: 'Lillian (Cinaglia) Troto', dates: '? – bef. Aug 2015',
    branch: 'cinaglia', conf: 'obit', gen: 1, x: 1690, y: 230,
    shortRole: 'Maternal Aunt',
    role: 'Maternal Aunt of Tony Vizzone',
    places: 'New Jersey',
    parents: ['joseph_cinaglia', 'frances_manato'], spouses: [], children: [],
    notes: 'Named as deceased sister "Lillian Troto" in Leo Cinaglia’s Aug 2015 obituary. (Unverified lead: Onofrio & Lillian Trotto at 427 S. 3rd St., Camden in 1950 — kept separate pending maiden-name proof.)',
    sources: ['Leo Cinaglia Obituary (The Daily Journal, Aug 2015).']
  },
  {
    id: 'eleanor_cinaglia', name: 'Eleanor Cinaglia', dates: '? – bef. Aug 2015',
    branch: 'cinaglia', conf: 'obit', gen: 1, x: 1890, y: 230,
    shortRole: 'Maternal Aunt',
    role: 'Maternal Aunt of Tony Vizzone',
    places: 'New Jersey',
    parents: ['joseph_cinaglia', 'frances_manato'], spouses: [], children: [],
    notes: 'Named as deceased sister "Eleanor Cinaglia" in Leo Cinaglia’s Aug 2015 obituary.',
    sources: ['Leo Cinaglia Obituary (The Daily Journal, Aug 2015).']
  },
  {
    id: 'mary_quaranto', name: 'Mary Quaranto', dates: 'ca. 1907–1909 – Jul 19, 1979',
    branch: 'quaranto', conf: 'primary', gen: 1, x: 2110, y: 230,
    shortRole: 'Step-Aunt',
    role: 'Sister of Luigi Quaranto (Step-Aunt)',
    places: '226 Pine St., Camden → Cherry Hill, NJ',
    parents: ['joseph_quaranto', 'anna_quaranto'], spouses: [], children: [],
    notes: 'Enumerated single at age 41 with mother Anna and brother Louis at 226 Pine St. in 1950. Died July 19, 1979, age 72, resident of Cherry Hill Township.',
    sources: ['1950 U.S. Census, Camden City, ED 24-43, Sheet 6, Line 9.', 'NJ Death Index 1979 M–R, p. 1133, Cert. No. 032030.']
  },
  {
    id: 'james_quaranto', name: 'James A. Quaranto', dates: 'ca. 1915–1916 – Feb 25, 1974',
    branch: 'quaranto', conf: 'primary', gen: 1, x: 2310, y: 230,
    shortRole: 'Step-Uncle',
    role: 'Brother of Luigi Quaranto (Step-Uncle)',
    places: '226 Pine St. (1940) → 236 Pine St., Camden (1950) → Pennsauken, NJ',
    parents: ['joseph_quaranto', 'anna_quaranto'], spouses: ['susan_quaranto'], children: ['ann_cybulski', 'joseph_s_quaranto', 'james_quaranto_jr'],
    notes: 'Lived with parents at 226 Pine St. in 1940 (age 24, WPA laborer) and next door at 236 Pine St. in 1950 (truck driver, wholesale plumbing). Died February 25, 1974 in Gloucester Twp, resident of Pennsauken Twp, Camden Co., NJ.',
    sources: ['1940 U.S. Census, ED 22-31, Sheet 4A, Line 38.', '1950 U.S. Census, ED 24-43, Sheet 6, Line 18.', 'NJ Death Index 1974 P–Z, p. 0671, File No. 12320.']
  },
  {
    id: 'susan_quaranto', name: 'Susan M. Quaranto', dates: 'Aug 15, 1917 – Apr 19, 1995',
    branch: 'quaranto', conf: 'primary', gen: 1, x: 2510, y: 230,
    shortRole: 'Wife of James',
    role: 'Wife of James A. Quaranto',
    places: 'Camden → Audubon / Cherry Hill, NJ',
    parents: [], spouses: ['james_quaranto'], children: ['ann_cybulski', 'joseph_s_quaranto', 'james_quaranto_jr'],
    notes: 'Daughter of Rose Deraio (b. Italy). Died April 19, 1995, age 77, in Cherry Hill, resident of Audubon Borough.',
    sources: ['1940 U.S. Census, ED 22-31, Sheet 4A, Line 39.', '1950 U.S. Census, ED 24-43, Sheet 6, Line 19.', 'NJ Death Index 1995 M–S, p. 960, File No. 0024076.']
  },
  {
    id: 'margaret_fruggiero', name: 'Margaret (Quaranto) Fruggiero', dates: 'ca. 1917–1918 – ?',
    branch: 'quaranto', conf: 'primary', gen: 1, x: 2730, y: 230,
    shortRole: 'Step-Aunt',
    role: 'Sister of Luigi Quaranto (Step-Aunt)',
    places: '226 Pine St., Camden, NJ (1940)',
    parents: ['joseph_quaranto', 'anna_quaranto'], spouses: ['tony_fruggiero'], children: ['vito_fruggiero', 'mary_goode'],
    notes: 'Enumerated at 226 Pine St. in 1940 with husband Tony Fruggiero (shoemaker, b. Italy) and infant children Vito & Marie. Confirmed as Quaranto sister by Vito Fruggiero’s 2013 obituary naming "aunt Nettie Blachniak" and "cousin James Quaranto".',
    sources: ['1940 U.S. Census, ED 22-31, Sheet 4B, Lines 41–44.', 'Vito J. Fruggiero Obituary (Courier-Post, May 2013).']
  },
  {
    id: 'tony_fruggiero', name: 'Tony Fruggiero', dates: 'ca. 1904–1905 – ?',
    branch: 'quaranto', conf: 'primary', gen: 1, x: 2930, y: 230,
    shortRole: 'Husband of Margaret',
    role: 'Husband of Margaret Quaranto',
    places: 'Italy → 226 Pine St., Camden, NJ',
    parents: [], spouses: ['margaret_fruggiero'], children: ['vito_fruggiero', 'mary_goode'],
    notes: 'Born in Italy ca. 1904–1905; shoemaker living at 226 Pine St. in 1940.',
    sources: ['1940 U.S. Census, ED 22-31, Sheet 4B, Line 41.']
  },
  {
    id: 'rose_quaranto', name: 'Rose Quaranto', dates: 'ca. 1921–1922 – ?',
    branch: 'quaranto', conf: 'primary', gen: 1, x: 3130, y: 230,
    shortRole: 'Step-Aunt',
    role: 'Sister of Luigi Quaranto (Step-Aunt)',
    places: '226 Pine St., Camden, NJ (1940)',
    parents: ['joseph_quaranto', 'anna_quaranto'], spouses: [], children: [],
    notes: 'Enumerated at age 18 in 1940 at 226 Pine St. (no longer at 226 Pine St. by 1950, likely married).',
    sources: ['1940 U.S. Census, ED 22-31, Sheet 4A, Line 35.']
  },
  {
    id: 'nettie_blachniak', name: 'Antoinette "Nettie" (Quaranto) Blachniak', dates: 'ca. 1925–1926 – ?',
    branch: 'quaranto', conf: 'primary', gen: 1, x: 3330, y: 230,
    shortRole: 'Step-Aunt',
    role: 'Sister of Luigi Quaranto (Step-Aunt)',
    places: '226 Pine St., Camden → Deptford, NJ',
    parents: ['joseph_quaranto', 'anna_quaranto'], spouses: ['marion_blachniak'], children: ['gerald_blachniak', 'mike_blachniak', 'john_blachniak'],
    notes: 'Real-estate office secretary at 226 Pine St. in 1950; married Marion "Mac" Blachniak. Survived Mac (2008) and nephew Vito Fruggiero (2013).',
    sources: ['1940 U.S. Census, ED 22-31, Sheet 4A, Line 36.', '1950 U.S. Census, ED 24-43, Sheet 6, Line 11.', 'Marion Blachniak Obituary (South Jersey Times, Oct 2008).']
  },
  {
    id: 'marion_blachniak', name: 'Marion "Mac" Blachniak', dates: 'ca. 1922 – Oct 20, 2008',
    branch: 'quaranto', conf: 'obit', gen: 1, x: 3530, y: 230,
    shortRole: 'Husband of Nettie',
    role: 'Husband of Antoinette "Nettie" Quaranto',
    places: 'Camden → Deptford, NJ',
    parents: [], spouses: ['nettie_blachniak'], children: ['gerald_blachniak', 'mike_blachniak', 'john_blachniak'],
    notes: 'U.S. Coast Guard Auxiliary Flotilla 35 Commander. Died Oct 20, 2008, age 86, in Deptford, NJ.',
    sources: ['Marion "Mac" Blachniak Obituary (South Jersey Times, Oct 23, 2008).']
  },

  // === GENERATION 2 ===
  {
    id: 'tony_vizzone', name: 'Anthony Joseph "Tony" Vizzone', dates: 'ca. 1940–1941 – ?',
    branch: 'immediate', conf: 'primary', gen: 2, x: 100, y: 420,
    shortRole: 'Subject · Cozumel',
    role: 'SUBJECT · Son of Dominick & Mafalda Vizzone',
    places: 'Camden, NJ (812 S. 3rd St., 1950) → Cozumel, Quintana Roo, Mexico (buried)',
    parents: ['dominick_vizzone', 'mafalda_cinaglia'], spouses: ['maria_vizzone'], children: ['anthony_vizzone_jr', 'alan_vizzone', 'francesca_vizzone', 'amy_vizzone'],
    notes: 'Born ca. 1940–1941 in New Jersey (age 9 in April 1950 Census at 812 S. 3rd St., Camden). Lived for many years in Cozumel, Quintana Roo, Mexico, where he is buried. Married Maria and had four children: Anthony, Alan, Francesca, and Amy.',
    sources: ['1950 U.S. Census, Camden City, ED 24-48, Sheet 3, Line 4 ("Vizzone, Anthony", age 9, NJ).', 'User-confirmed life in Cozumel, burial, wife Maria, and 4 children.']
  },
  {
    id: 'maria_vizzone', name: 'Maria Vizzone', dates: '—',
    branch: 'immediate', conf: 'user', gen: 2, x: 310, y: 420,
    shortRole: 'Wife of Tony',
    role: 'Wife of Anthony Joseph "Tony" Vizzone',
    places: 'Cozumel, Quintana Roo, Mexico',
    parents: [], spouses: ['tony_vizzone'], children: ['anthony_vizzone_jr', 'alan_vizzone', 'francesca_vizzone', 'amy_vizzone'],
    notes: 'Wife of Anthony Joseph "Tony" Vizzone and mother of Anthony, Alan, Francesca, and Amy.',
    sources: ['User-confirmed family knowledge.']
  },
  {
    id: 'frances_vizzone', name: 'Frances Vizzone', dates: 'ca. 1942–1943 – ?',
    branch: 'immediate', conf: 'primary', gen: 2, x: 520, y: 420,
    shortRole: 'Full Sister',
    role: 'Full Sister of Tony Vizzone',
    places: 'Camden, NJ (812 S. 3rd St., 1950)',
    parents: ['dominick_vizzone', 'mafalda_cinaglia'], spouses: [], children: [],
    notes: 'Daughter of Dominick & Mafalda Vizzone (age 7, 2nd grade in April 1950 Census, recorded as "Vizzone, Francis", Female). Zero NJ Marriage Index bride entries 1958–1975 under Vizzone or Quaranto; Mafalda’s Sep 1984 Courier-Post obituary is the quickest way to identify her married name.',
    sources: ['1950 U.S. Census, Camden City, ED 24-48, Sheet 3, Line 5 (Sample line confirming Daughter, Female, age 7, father b. Italy, mother b. NJ).']
  },
  {
    id: 'louis_quaranto_jr', name: 'Louis A. Quaranto Jr.', dates: 'Apr 1952 – living',
    branch: 'immediate', conf: 'lead', gen: 2, x: 740, y: 420,
    shortRole: 'Half-Brother Match',
    role: 'Strongest Match for Tony’s Maternal Half-Brother ("Luis")',
    places: 'South Jersey (Hi-Nella, Cherry Hill, Oaklyn, Williamstown area)',
    parents: ['mafalda_cinaglia', 'luigi_quaranto'], spouses: [], children: [],
    notes: 'Born April 1952 — four months after Mafalda Cinaglia & Louis L. Quaranti’s Dec 1951 Camden City marriage. Public records directly link him to Luigi L. Quaranto and place him in both Hi-Nella (Luigi’s residence at death) and Cherry Hill (Mafalda’s residence at death). Independently matches family recollection of half-brother "Luis". Pending primary birth certificate or Sept 1984 / Dec 1988 Courier-Post obituary for 100% formal confirmation. (Private contact details omitted.)',
    sources: ['NJ Marriage Index 1951 File 41841 & 1984/1988 NJ Death Indexes (chronology & town match).', 'Public records index linking Louis A. Quaranto Jr. (b. Apr 1952) to Luigi L. Quaranto.', 'User-confirmed family clue ("half brother ... I think it was Luis").']
  },
  {
    id: 'anthony_r_cinaglia', name: 'Anthony R. Cinaglia', dates: 'May 20, 1959 – Aug 23, 2009',
    branch: 'cinaglia', conf: 'primary', gen: 2, x: 960, y: 420,
    shortRole: '1st Cousin',
    role: 'Maternal 1st Cousin (Son of Leo & Virginia)',
    places: 'Vineland → Ocean City, NJ',
    parents: ['leo_cinaglia', 'virginia_granato'], spouses: [], children: [],
    notes: 'Followed his father as President of UFCW Local 56; married Sharon. Died Aug 23, 2009, age 50.',
    sources: ['NJ Death Index 2001–2017, File No. 20090062011.', 'Leo Cinaglia Obituary (2015).']
  },
  {
    id: 'joseph_l_cinaglia', name: 'Joseph L. Cinaglia', dates: 'Living',
    branch: 'cinaglia', conf: 'obit', gen: 2, x: 1160, y: 420,
    shortRole: '1st Cousin',
    role: 'Maternal 1st Cousin (Son of Leo & Virginia)',
    places: 'Ocean City / Egg Harbor Twp, NJ',
    parents: ['leo_cinaglia', 'virginia_granato'], spouses: [], children: [],
    notes: 'Son of Leo & Virginia Cinaglia; married Susan.',
    sources: ['Leo Cinaglia Obituary (Aug 2015).']
  },
  {
    id: 'mary_capriotti', name: 'Mary F. (Cinaglia) Capriotti', dates: 'Living',
    branch: 'cinaglia', conf: 'obit', gen: 2, x: 1360, y: 420,
    shortRole: '1st Cousin',
    role: 'Maternal 1st Cousin (Daughter of Leo & Virginia)',
    places: 'Vineland, NJ',
    parents: ['leo_cinaglia', 'virginia_granato'], spouses: [], children: ['michelle_graiff', 'michael_capriotti'],
    notes: 'Daughter of Leo & Virginia Cinaglia; fiancé Dr. John Herrmann (2015 obit).',
    sources: ['Leo Cinaglia Obituary (Aug 2015).']
  },
  {
    id: 'theresa_dell', name: 'Theresa (Cinaglia) Dell', dates: 'Living',
    branch: 'cinaglia', conf: 'obit', gen: 2, x: 1560, y: 420,
    shortRole: '1st Cousin',
    role: 'Maternal 1st Cousin (Daughter of Leo & Virginia)',
    places: 'Vineland, NJ',
    parents: ['leo_cinaglia', 'virginia_granato'], spouses: [], children: ['stephen_hague', 'kristyn_hague', 'katelyn_hague'],
    notes: 'Daughter of Leo & Virginia Cinaglia; married Skip Dell.',
    sources: ['Leo Cinaglia Obituary (Aug 2015).']
  },
  {
    id: 'david_cinaglia', name: 'David Cinaglia', dates: 'Living',
    branch: 'cinaglia', conf: 'obit', gen: 2, x: 1760, y: 420,
    shortRole: '1st Cousin',
    role: 'Maternal 1st Cousin (Son of Howard & Helen)',
    places: 'Florida / NJ',
    parents: ['howard_cinaglia', 'helen_cinaglia'], spouses: [], children: [],
    notes: 'Son of Howard T. & Helen M. Cinaglia.',
    sources: ['Howard T. Cinaglia Obituary (Jun 2015).']
  },
  {
    id: 'andrea_cinaglia', name: 'Andrea Cinaglia', dates: 'Living',
    branch: 'cinaglia', conf: 'obit', gen: 2, x: 1960, y: 420,
    shortRole: '1st Cousin',
    role: 'Maternal 1st Cousin (Daughter of Howard & Helen)',
    places: 'Florida / NJ',
    parents: ['howard_cinaglia', 'helen_cinaglia'], spouses: [], children: [],
    notes: 'Daughter of Howard T. & Helen M. Cinaglia.',
    sources: ['Howard T. Cinaglia Obituary (Jun 2015).']
  },
  {
    id: 'ann_cybulski', name: 'Ann Marie (Quaranto) Cybulski', dates: 'ca. 1939 – Apr 11, 2012',
    branch: 'quaranto', conf: 'primary', gen: 2, x: 2210, y: 420,
    shortRole: 'Step-Cousin',
    role: 'Step-Cousin (Daughter of James & Susan Quaranto)',
    places: 'Camden → Cherry Hill → Mullica Hill, NJ',
    parents: ['james_quaranto', 'susan_quaranto'], spouses: [], children: ['gary_cybulski', 'lisa_wescoat', 'beth_stanton'],
    notes: 'Infant granddaughter at 226 Pine St. in 1940; owned Mines #2 Trucking & Sugar Plum Corner in Berlin, NJ. Entombed at Calvary Cemetery, Cherry Hill.',
    sources: ['1940 U.S. Census, ED 22-31, Sheet 4A, Line 40.', '1950 U.S. Census, ED 24-43, Sheet 6, Line 20.', 'Ann Marie Cybulski Obituary (Courier-Post, Apr 13, 2012).']
  },
  {
    id: 'joseph_s_quaranto', name: 'Joseph Steven Quaranto', dates: 'May 6, 1941 – May 29, 2010',
    branch: 'quaranto', conf: 'primary', gen: 2, x: 2420, y: 420,
    shortRole: 'Step-Cousin',
    role: 'Step-Cousin (Son of James & Susan Quaranto)',
    places: 'Camden → Pennsauken → Barrington, NJ',
    parents: ['james_quaranto', 'susan_quaranto'], spouses: [], children: [],
    notes: 'Teamsters Local 676; married Karen A. Engstrom in Oct 1980 (Voorhees Twp, File 52452). Father of 8 children. Buried at St. Joseph’s Cemetery, Blackwood. (Verified via obit as Luigi’s nephew, NOT Tony’s half-brother.)',
    sources: ['1950 U.S. Census, ED 24-43, Sheet 6, Line 21.', 'NJ Marriage Index 1980 File 52452.', 'NJ Death Index 20100028085 & Courier-Post Obituary (Jun 1, 2010).']
  },
  {
    id: 'james_quaranto_jr', name: 'James S. Quaranto Jr.', dates: 'Jul 1945 – living',
    branch: 'quaranto', conf: 'primary', gen: 2, x: 2630, y: 420,
    shortRole: 'Step-Cousin',
    role: 'Step-Cousin (Son of James & Susan Quaranto)',
    places: 'Camden → Voorhees area, NJ',
    parents: ['james_quaranto', 'susan_quaranto'], spouses: [], children: [],
    notes: 'Age 4 at 236 Pine St. in 1950; named as surviving brother in Joseph Steven Quaranto’s 2010 obit and cousin in Vito Fruggiero (2013) & Mary Goode (2020) obits.',
    sources: ['1950 U.S. Census, ED 24-43, Sheet 6, Line 22.', 'Joseph Steven Quaranto (2010) & Mary Goode (2020) Obituaries.']
  },
  {
    id: 'vito_fruggiero', name: 'Vito J. Fruggiero', dates: 'ca. 1938 – May 2, 2013',
    branch: 'quaranto', conf: 'primary', gen: 2, x: 2840, y: 420,
    shortRole: 'Step-Cousin',
    role: 'Step-Cousin (Son of Tony & Margaret Fruggiero)',
    places: '226 Pine St., Camden → Voorhees, NJ',
    parents: ['margaret_fruggiero', 'tony_fruggiero'], spouses: [], children: [],
    notes: 'Age 2 at 226 Pine St. in 1940. Buried at Calvary Cemetery, Cherry Hill. His 2013 obituary linked the Fruggiero, Quaranto, Cybulski, and Blachniak branches.',
    sources: ['1940 U.S. Census, ED 22-31, Sheet 4B, Line 43.', 'Vito J. Fruggiero Obituary (Courier-Post, May 3, 2013).']
  },
  {
    id: 'mary_goode', name: 'Mary E. "Marie" (Fruggiero) Goode', dates: 'ca. Nov 1939 – Dec 12, 2020',
    branch: 'quaranto', conf: 'primary', gen: 2, x: 3050, y: 420,
    shortRole: 'Step-Cousin',
    role: 'Step-Cousin (Daughter of Tony & Margaret Fruggiero)',
    places: 'Camden → Delaware → Voorhees, NJ',
    parents: ['margaret_fruggiero', 'tony_fruggiero'], spouses: [], children: [],
    notes: '5 months old at 226 Pine St. in April 1940. Wife of Bruce A. Goode Jr.; entombed at Calvary Cemetery, Cherry Hill.',
    sources: ['1940 U.S. Census, ED 22-31, Sheet 4B, Line 44.', 'Mary E. Goode Obituary (Bradley Funeral Home, Dec 2020).']
  },
  {
    id: 'gerald_blachniak', name: 'Gerald Blachniak', dates: 'Living',
    branch: 'quaranto', conf: 'obit', gen: 2, x: 3260, y: 420,
    shortRole: 'Step-Cousin',
    role: 'Step-Cousin (Son of Mac & Nettie Blachniak)',
    places: 'South Jersey',
    parents: ['nettie_blachniak', 'marion_blachniak'], spouses: [], children: [],
    notes: 'Son of Marion & Antoinette (Quaranto) Blachniak; married Diane.',
    sources: ['Marion Blachniak Obituary (Oct 2008).']
  },
  {
    id: 'mike_blachniak', name: 'Mike Blachniak', dates: 'Living',
    branch: 'quaranto', conf: 'obit', gen: 2, x: 3450, y: 420,
    shortRole: 'Step-Cousin',
    role: 'Step-Cousin (Son of Mac & Nettie Blachniak)',
    places: 'South Jersey',
    parents: ['nettie_blachniak', 'marion_blachniak'], spouses: [], children: [],
    notes: 'Son of Marion & Antoinette (Quaranto) Blachniak.',
    sources: ['Marion Blachniak Obituary (Oct 2008).']
  },
  {
    id: 'john_blachniak', name: 'John Blachniak', dates: 'Living',
    branch: 'quaranto', conf: 'obit', gen: 2, x: 3640, y: 420,
    shortRole: 'Step-Cousin',
    role: 'Step-Cousin (Son of Mac & Nettie Blachniak)',
    places: 'South Jersey',
    parents: ['nettie_blachniak', 'marion_blachniak'], spouses: [], children: [],
    notes: 'Son of Marion & Antoinette (Quaranto) Blachniak; married Linda.',
    sources: ['Marion Blachniak Obituary (Oct 2008).']
  },

  // === GENERATION 3 ===
  {
    id: 'anthony_vizzone_jr', name: 'Anthony Vizzone', dates: '—',
    branch: 'immediate', conf: 'user', gen: 3, x: 20, y: 610,
    shortRole: 'Son of Tony & Maria',
    role: 'Son of Tony & Maria Vizzone',
    places: 'Cozumel / Family Line',
    parents: ['tony_vizzone', 'maria_vizzone'], spouses: [], children: [],
    notes: 'Child of Anthony Joseph "Tony" Vizzone and Maria.',
    sources: ['User-confirmed family knowledge.']
  },
  {
    id: 'alan_vizzone', name: 'Alan Vizzone', dates: '—',
    branch: 'immediate', conf: 'user', gen: 3, x: 210, y: 610,
    shortRole: 'Son of Tony & Maria',
    role: 'Son of Tony & Maria Vizzone',
    places: 'Cozumel / Family Line',
    parents: ['tony_vizzone', 'maria_vizzone'], spouses: [], children: [],
    notes: 'Child of Anthony Joseph "Tony" Vizzone and Maria.',
    sources: ['User-confirmed family knowledge.']
  },
  {
    id: 'francesca_vizzone', name: 'Francesca Vizzone', dates: '—',
    branch: 'immediate', conf: 'user', gen: 3, x: 400, y: 610,
    shortRole: 'Daughter of Tony',
    role: 'Daughter of Tony & Maria Vizzone',
    places: 'Cozumel / Family Line',
    parents: ['tony_vizzone', 'maria_vizzone'], spouses: [], children: [],
    notes: 'Child of Anthony Joseph "Tony" Vizzone and Maria.',
    sources: ['User-confirmed family knowledge.']
  },
  {
    id: 'amy_vizzone', name: 'Amy Vizzone', dates: '—',
    branch: 'immediate', conf: 'user', gen: 3, x: 590, y: 610,
    shortRole: 'Daughter of Tony',
    role: 'Daughter of Tony & Maria Vizzone',
    places: 'Cozumel / Family Line',
    parents: ['tony_vizzone', 'maria_vizzone'], spouses: [], children: [],
    notes: 'Child of Anthony Joseph "Tony" Vizzone and Maria.',
    sources: ['User-confirmed family knowledge.']
  },
  {
    id: 'michelle_graiff', name: 'Michelle (Capriotti) Graiff', dates: 'Living',
    branch: 'cinaglia', conf: 'obit', gen: 3, x: 1180, y: 610,
    shortRole: 'Leo’s Granddaughter',
    role: 'Granddaughter of Leo Cinaglia',
    places: 'New Jersey',
    parents: ['mary_capriotti'], spouses: [], children: [],
    notes: 'Married Jonathan Graiff; mother of Alexandra Graiff.',
    sources: ['Leo Cinaglia Obituary (Aug 2015).']
  },
  {
    id: 'michael_capriotti', name: 'Michael Capriotti', dates: 'Living',
    branch: 'cinaglia', conf: 'obit', gen: 3, x: 1370, y: 610,
    shortRole: 'Leo’s Grandson',
    role: 'Grandson of Leo Cinaglia',
    places: 'New Jersey',
    parents: ['mary_capriotti'], spouses: [], children: [],
    notes: 'Married Holly; father of Marco, Milania, and Avalina Capriotti.',
    sources: ['Leo Cinaglia Obituary (Aug 2015).']
  },
  {
    id: 'stephen_hague', name: 'Stephen Hague', dates: 'Living',
    branch: 'cinaglia', conf: 'obit', gen: 3, x: 1560, y: 610,
    shortRole: 'Leo’s Grandson',
    role: 'Grandson of Leo Cinaglia',
    places: 'New Jersey',
    parents: ['theresa_dell'], spouses: [], children: [],
    notes: 'Son of Theresa (Cinaglia) Dell.',
    sources: ['Leo Cinaglia Obituary (Aug 2015).']
  },
  {
    id: 'kristyn_hague', name: 'Kristyn Hague', dates: 'Living',
    branch: 'cinaglia', conf: 'obit', gen: 3, x: 1750, y: 610,
    shortRole: 'Leo’s Granddaughter',
    role: 'Granddaughter of Leo Cinaglia',
    places: 'New Jersey',
    parents: ['theresa_dell'], spouses: [], children: [],
    notes: 'Daughter of Theresa (Cinaglia) Dell.',
    sources: ['Leo Cinaglia Obituary (Aug 2015).']
  },
  {
    id: 'katelyn_hague', name: 'Katelyn Hague', dates: 'Living',
    branch: 'cinaglia', conf: 'obit', gen: 3, x: 1940, y: 610,
    shortRole: 'Leo’s Granddaughter',
    role: 'Granddaughter of Leo Cinaglia',
    places: 'New Jersey',
    parents: ['theresa_dell'], spouses: [], children: [],
    notes: 'Daughter of Theresa (Cinaglia) Dell.',
    sources: ['Leo Cinaglia Obituary (Aug 2015).']
  },
  {
    id: 'gary_cybulski', name: 'Gary James Cybulski', dates: 'Living',
    branch: 'quaranto', conf: 'obit', gen: 3, x: 2150, y: 610,
    shortRole: 'Quaranto Line',
    role: 'Son of Ann Marie (Quaranto) Cybulski',
    places: 'South Jersey',
    parents: ['ann_cybulski'], spouses: [], children: [],
    notes: 'Son of Ann Marie Cybulski; named in 2012 & 2013 family obituaries.',
    sources: ['Ann Marie Cybulski Obituary (2012) & Vito Fruggiero Obituary (2013).']
  },
  {
    id: 'lisa_wescoat', name: 'Lisa (Cybulski) Wescoat', dates: 'Living',
    branch: 'quaranto', conf: 'obit', gen: 3, x: 2340, y: 610,
    shortRole: 'Quaranto Line',
    role: 'Daughter of Ann Marie (Quaranto) Cybulski',
    places: 'South Jersey',
    parents: ['ann_cybulski'], spouses: [], children: [],
    notes: 'Married Scott Wescoat; named in 2012, 2013 & 2020 family obituaries.',
    sources: ['Ann Marie Cybulski (2012), Vito Fruggiero (2013), & Mary Goode (2020) Obituaries.']
  },
  {
    id: 'beth_stanton', name: 'Beth Ann (Cybulski) Stanton', dates: 'Living',
    branch: 'quaranto', conf: 'obit', gen: 3, x: 2530, y: 610,
    shortRole: 'Quaranto Line',
    role: 'Daughter of Ann Marie (Quaranto) Cybulski',
    places: 'South Jersey',
    parents: ['ann_cybulski'], spouses: [], children: [],
    notes: 'Married Andrew Stanton; named in 2012, 2013 & 2020 family obituaries.',
    sources: ['Ann Marie Cybulski (2012), Vito Fruggiero (2013), & Mary Goode (2020) Obituaries.']
  }
];

const TIMELINE = [
  { year: 'ca. 1875', title: 'Joseph Quaranto born in Italy', detail: 'Future father of Luigi L. Quaranto; later owned 226 Pine St., Camden.', branch: 'quaranto' },
  { year: 'Mar 19, 1884', title: 'Joseph Cinaglia born in Italy', detail: 'Tony Vizzone’s maternal grandfather (SSDI & 1950 Census).', branch: 'cinaglia' },
  { year: 'ca. 1911–12', title: 'Dominick Vizzone born in Italy', detail: 'Tony Vizzone’s father; later became a naturalized U.S. citizen and Camden barber.', branch: 'vizzone' },
  { year: 'May 13, 1919', title: 'Luigi L. ("Louis") Quaranto born in NJ', detail: 'Born to Joseph & Anna Quaranto of Camden Ward 5 (1940 Census & 1988 NJ Death Index).', branch: 'quaranto' },
  { year: 'May 17, 1920', title: 'Mafalda F. Cinaglia born in NJ', detail: 'Tony Vizzone’s mother (SSDI & 1984 NJ Death Index).', branch: 'immediate' },
  { year: 'Jun 1923', title: 'Mercurio Vizzone dies in Camden City (Lead)', detail: 'Earliest Camden Vizzone vital record (NJ Death Index Reel 06, p. n129).', branch: 'vizzone' },
  { year: 'May 10, 1924', title: 'Leo Cinaglia born in Pittsburgh, PA', detail: 'Proves Joseph & Frances (Manato) Cinaglia resided in Pittsburgh before moving to Camden.', branch: 'cinaglia' },
  { year: '1931', title: 'Frances (Manato) Cinaglia passes away', detail: 'Several Cinaglia children later stayed at St. Michael’s Orphanage, Hopewell, NJ during the 1930s.', branch: 'cinaglia' },
  { year: 'Apr 1940', title: '1940 Census at 226 Pine St., Camden', detail: 'Joseph (64) & Anna (49) Quaranto, Louis (20), James & Susan, Rose, Nettie, & Tony/Margaret Fruggiero.', branch: 'quaranto' },
  { year: 'ca. 1940–41', title: 'Anthony Joseph "Tony" Vizzone born in NJ', detail: 'Followed by full sister Frances Vizzone ca. 1942–1943.', branch: 'immediate' },
  { year: 'Apr 12, 1950', title: '1950 Census at 812 S. 3rd St., Camden', detail: 'Dominick (38, barber), Mafalda (27/29), Anthony (9), Frances (7), & grandfather Joseph Cinaglia (66).', branch: 'immediate' },
  { year: 'Dec 1951', title: 'Mafalda Cinaglia marries Louis L. Quaranti', detail: 'Camden City, NJ (NJ Marriage Index 1951, File No. 41841).', branch: 'immediate' },
  { year: 'Apr 1952', title: 'Louis A. Quaranto Jr. born (Strongest Match)', detail: 'Born 4 months after Mafalda & Louis’s Camden wedding; matches half-brother clue "Luis".', branch: 'immediate' },
  { year: 'Sep 24, 1957', title: 'Patrolman Louis Quaranto in Camden Courier-Post', detail: 'Patrolled South Camden Broadway blocks from 812 S. 3rd St. and 226 Pine St.', branch: 'quaranto' },
  { year: 'Apr 1964', title: 'Joseph Cinaglia passes away in NJ', detail: 'Age 80 (SSDI).', branch: 'cinaglia' },
  { year: 'Sep 9, 1984', title: 'Mafalda (Cinaglia) Quaranto passes away', detail: 'Age 64, Cherry Hill Twp, Camden Co., NJ (NJ Death Cert. 045464).', branch: 'immediate' },
  { year: 'Dec 26, 1988', title: 'Luigi L. Quaranto passes away', detail: 'Age 69, Evesham Twp; resident of Hi-Nella Boro, Camden Co., NJ (NJ Death File 0065759).', branch: 'quaranto' },
  { year: 'Jun & Aug 2015', title: 'Howard T. & Leo Cinaglia pass away', detail: 'Leo’s Aug 2015 Daily Journal obituary named sister "Mafalda Quaranto", unlocking the Quaranto branch.', branch: 'cinaglia' }
];
