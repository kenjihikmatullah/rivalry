import type { Match, MatchSource } from './match';

const bwfHeadToHead: MatchSource = {
  label: 'BWF head-to-head record',
  url: 'https://bwfbadminton.com/players/head-to-head/?t1p1=50906&t2p1=50152',
};

const superSeries2007: MatchSource = {
  label: '2007 BWF Super Series calendar and venues',
  url: 'https://en.wikipedia.org/wiki/2007_BWF_Super_Series',
};

const superSeries2009: MatchSource = {
  label: '2009 BWF Super Series calendar and venues',
  url: 'https://en.wikipedia.org/wiki/2009_BWF_Super_Series',
};

type MatchEntry = Pick<
  Match,
  'id' | 'tournament' | 'round' | 'winner' | 'highlight' | 'videoUrl'
> & {
  // A year alone means the exact match date could not be verified.
  date: string | number;
  bwfEvent: string;
  scores: readonly (readonly [lee: number, lin: number])[];
  venue?: string;
  durationMinutes?: number;
  status?: Match['status'];
  source?: MatchSource;
};

const entries: readonly MatchEntry[] = [
  {
    id: 'thomas-cup-qualifiers-2004',
    date: '2004-02-22',
    tournament: 'Thomas Cup',
    round: 'Asia preliminaries final',
    bwfEvent: '652/tuc-asia-preliminaries-2004',
    winner: 'lin',
    scores: [
      [15, 3],
      [13, 15],
      [6, 15],
    ],
    venue: 'Kuala Lumpur, Malaysia',
    highlight:
      'Lee took the first game 15–3 in their first recorded meeting, but Lin won the next 2 in this Thomas Cup qualifying tie.',
    source: {
      label: 'Olympics.com rivalry retrospective',
      url: 'https://www.olympics.com/en/news/lee-chong-wei-obsession-lin-dan-better-player',
    },
  },
  {
    id: 'malaysia-open-2005',
    date: '2005-07-10',
    tournament: 'Malaysia Open',
    round: 'Final',
    bwfEvent: '607/proton-malaysia-open-2005',
    winner: 'lee',
    scores: [
      [17, 15],
      [9, 15],
      [15, 9],
    ],
    venue: 'Kuala Lumpur, Malaysia',
    durationMinutes: 88,
    highlight:
      'Lee won their first individual final on home soil, taking the deciding game 15–9 after Lin had leveled the match.',
    source: {
      label: 'AFP retrospective, via China Daily',
      url: 'https://www.chinadaily.com.cn/a/202005/21/WS5ec5d7f2a310a8b24115735f.html',
    },
  },
  {
    id: 'hong-kong-open-2005',
    date: 2005,
    tournament: 'Hong Kong Open',
    round: 'Semifinal',
    bwfEvent: '634/yonex-sunrise-hong-kong-badminon-championship-2005',
    winner: 'lin',
    scores: [
      [4, 15],
      [6, 15],
    ],
    venue: 'Queen Elizabeth Stadium, Hong Kong',
    highlight: 'Lin gave up just 10 points across 2 games to reach the Hong Kong Open final.',
    source: {
      label: 'South China Morning Post on the 2005 tournament',
      url: 'https://www.scmp.com/article/523206/chan-stretches-world-champion',
    },
  },
  {
    id: 'all-england-2006',
    date: '2006-01-21',
    tournament: 'All England Open',
    round: 'Semifinal',
    bwfEvent: '518/yonex-all-england-open-2006',
    winner: 'lin',
    scores: [
      [9, 15],
      [15, 10],
      [14, 17],
    ],
    venue: 'National Indoor Arena, Birmingham',
    highlight:
      'Lee took the semifinal to a deciding game, where Lin saved a match point and went through 17–14.',
    source: {
      label: 'Reuters semifinal report, via Rediff',
      url: 'https://www.rediff.com/sports/report/bad/20060122.htm',
    },
  },
  {
    id: 'malaysia-open-2006',
    date: '2006-06-18',
    tournament: 'Malaysia Open',
    round: 'Final',
    bwfEvent: '537/malaysia-open-2006',
    winner: 'lee',
    scores: [
      [21, 18],
      [18, 21],
      [23, 21],
    ],
    venue: 'Kuching, Malaysia',
    durationMinutes: 70,
    highlight:
      'Lee trailed 13–20 in the decider but saved 8 match points on his way to a 23–21 finish and a third straight Malaysia Open title.',
    source: {
      label: 'The Star’s report from Kuching',
      url: 'https://www.thestar.com.my/sport/other-sport/2006/06/19/double-joy-for-malaysia',
    },
  },
  {
    id: 'chinese-taipei-open-2006',
    date: '2006-06-25',
    tournament: 'Chinese Taipei Open',
    round: 'Final',
    bwfEvent: '538/chinese-taipei-open-2006',
    winner: 'lin',
    scores: [
      [18, 21],
      [21, 12],
      [11, 21],
    ],
    venue: 'Taipei',
    highlight:
      'Lin reversed the result of the previous week’s Malaysia Open final, allowing Lee 11 points in the deciding game.',
    source: {
      label: 'Lin Dan career results: 2006 Chinese Taipei Open',
      url: 'https://en.wikipedia.org/wiki/Lin_Dan_career_statistics',
    },
  },
  {
    id: 'macau-open-2006',
    date: '2006-07-23',
    tournament: 'Macau Open',
    round: 'Final',
    bwfEvent: '540/macau-open-championship-2006',
    winner: 'lin',
    scores: [
      [18, 21],
      [21, 18],
      [18, 21],
    ],
    venue: 'Tap Seac Multi-sports Pavilion, Macau',
    highlight:
      'Both players won a game 21–18 before Lin repeated that score in the decider to take the title.',
    source: {
      label: '2006 Macau Open men’s singles draw',
      url: 'https://en.wikipedia.org/wiki/2006_Macau_Open_(badminton)#Men%27s_singles',
    },
  },
  {
    id: 'hong-kong-open-2006',
    date: '2006-09-02',
    tournament: 'Hong Kong Open',
    round: 'Final',
    bwfEvent: '1898/hong-kong-open-2006',
    winner: 'lin',
    scores: [
      [19, 21],
      [21, 8],
      [16, 21],
    ],
    venue: 'Queen Elizabeth Stadium, Hong Kong',
    highlight:
      'Lee won the second game 21–8, the widest margin of the final, but Lin recovered to take the decider 21–16.',
    source: {
      label: 'The Star’s Hong Kong Open final report',
      url: 'https://www.thestar.com.my/sport/other-sport/2006/09/03/chong-wei-and-tan-fookwan-wah-crumble-in-hk-open-final',
    },
  },
  {
    id: 'sudirman-cup-2007',
    date: '2007-06-14',
    tournament: 'Sudirman Cup',
    round: 'Group stage',
    bwfEvent: '469/sudirman-cup-2007',
    winner: 'lee',
    scores: [
      [21, 17],
      [21, 17],
    ],
    venue: 'Scotstoun International Sports Arena, Glasgow',
    durationMinutes: 43,
    highlight: 'Lee won both games 21–17 in the men’s singles rubber of the mixed-team group tie.',
    source: {
      label: '2007 Sudirman Cup tournament and venue',
      url: 'https://en.wikipedia.org/wiki/2007_Sudirman_Cup',
    },
  },
  {
    id: 'china-masters-2007',
    date: '2007-07-14',
    tournament: 'China Masters',
    round: 'Semifinal',
    bwfEvent: '1884/china-masters-ss-2007',
    winner: 'lin',
    scores: [
      [21, 15],
      [14, 21],
      [15, 21],
    ],
    durationMinutes: 52,
    venue: 'Sichuan Provincial Gymnasium, Chengdu',
    highlight:
      'Lin answered a 15–21 opening loss by winning the next 2 games and booking a place in the China Masters final.',
    source: superSeries2007,
  },
  {
    id: 'japan-open-2007',
    date: '2007-09-15',
    tournament: 'Japan Open',
    round: 'Semifinal',
    bwfEvent: '25/yonex-open-japan-super-series-2007',
    winner: 'lee',
    scores: [
      [21, 19],
      [21, 15],
    ],
    durationMinutes: 41,
    venue: 'Tokyo Metropolitan Gymnasium',
    highlight:
      'Lee edged the opening game by 2 points and took the second 21–15 to reach the Japan Open final.',
    source: superSeries2007,
  },
  {
    id: 'hong-kong-open-2007',
    date: '2007-12-02',
    tournament: 'Hong Kong Open',
    round: 'Final',
    bwfEvent: '1889/hong-kong-super-series-2007',
    winner: 'lin',
    scores: [
      [21, 9],
      [15, 21],
      [15, 21],
    ],
    durationMinutes: 51,
    venue: 'Queen Elizabeth Stadium, Hong Kong',
    highlight:
      'Lee opened the final with a 21–9 game, but Lin turned it around with back-to-back 21–15 games.',
    source: {
      label: 'South China Morning Post on the 2007 finals venue',
      url: 'https://www.scmp.com/article/617746/form-lin-puts-rival-sword',
    },
  },
  {
    id: 'swiss-open-2008',
    date: '2008-03-16',
    tournament: 'Swiss Open',
    round: 'Final',
    bwfEvent: '33/wilson-swiss-super-series-2008',
    winner: 'lin',
    scores: [
      [13, 21],
      [18, 21],
    ],
    venue: 'St. Jakobshalle, Basel',
    durationMinutes: 37,
    highlight:
      'Lee narrowed the margin in the second game, but Lin closed out the Swiss Open final in straight games.',
  },
  {
    id: 'thomas-cup-2008',
    date: '2008-05-16',
    tournament: 'Thomas Cup',
    round: 'Semifinal',
    bwfEvent: '430/thomas-uber-cup-finals-2008',
    winner: 'lee',
    scores: [
      [21, 12],
      [21, 14],
    ],
    venue: 'Istora Senayan, Jakarta',
    durationMinutes: 36,
    highlight:
      'Lee won the head-to-head singles rubber 21–12, 21–14 in the Thomas Cup semifinal between Malaysia and China.',
    source: {
      label: '2008 Thomas Cup tournament and venue',
      url: 'https://en.wikipedia.org/wiki/2008_Thomas_%26_Uber_Cup',
    },
  },
  {
    id: 'beijing-2008',
    date: '2008-08-17',
    tournament: 'Olympic Games',
    round: 'Final',
    bwfEvent: '2723/beijing-2008-olympic-games',
    winner: 'lin',
    scores: [
      [12, 21],
      [8, 21],
    ],
    venue: 'Beijing University of Technology Gymnasium',
    durationMinutes: 41,
    highlight:
      'Lin won his first Olympic singles gold at home, holding Lee to 12 points in the first game and 8 in the second.',
    source: {
      label: 'BWF Beijing final report',
      url: 'https://olympics.bwfbadminton.com/news-single/2008/08/18/beijing-2008-lins-dan-it',
    },
  },
  {
    id: 'china-open-2008',
    date: '2008-11-23',
    tournament: 'China Open',
    round: 'Final',
    bwfEvent: '40/li-ning-china-open-super-series-08',
    winner: 'lin',
    scores: [
      [18, 21],
      [9, 21],
    ],
    durationMinutes: 39,
    venue: 'Yuanshen Sports Development Center, Shanghai',
    highlight:
      'After a 21–18 first game, Lin gave away just 9 points in the second to win the China Open title.',
    source: {
      label: '2008 BWF Super Series calendar and venues',
      url: 'https://en.wikipedia.org/wiki/2008_BWF_Super_Series',
    },
  },
  {
    id: 'all-england-2009',
    date: '2009-03-08',
    tournament: 'All England Open',
    round: 'Final',
    bwfEvent: '1835/yonex-all-england-open-super-series-2009',
    winner: 'lin',
    scores: [
      [19, 21],
      [12, 21],
    ],
    venue: 'National Indoor Arena, Birmingham',
    durationMinutes: 43,
    highlight:
      'Lin squeezed through the opening game 21–19, then won the second by 9 points to take the All England title.',
    source: superSeries2009,
  },
  {
    id: 'swiss-open-2009',
    date: '2009-03-15',
    tournament: 'Swiss Open',
    round: 'Final',
    bwfEvent: '45/wilson-swiss-super-series-2009',
    winner: 'lee',
    scores: [
      [21, 16],
      [21, 16],
    ],
    venue: 'St. Jakobshalle, Basel',
    durationMinutes: 52,
    highlight: 'Lee reversed the previous year’s Swiss Open final result, taking both games 21–16.',
    source: superSeries2009,
  },
  {
    id: 'sudirman-cup-2009',
    date: '2009-05-16',
    tournament: 'Sudirman Cup',
    round: 'Semifinal',
    bwfEvent: '991/li-ning-2009-sudirman-cup',
    winner: 'lin',
    scores: [
      [16, 21],
      [16, 21],
    ],
    venue: 'Guangzhou, China',
    durationMinutes: 56,
    highlight:
      'This time it was Lin who won the Sudirman Cup singles rubber, beating Lee 21–16 in both games of the semifinal.',
  },
  {
    id: 'china-masters-2009',
    date: '2009-09-19',
    tournament: 'China Masters',
    round: 'Semifinal',
    bwfEvent: '35/li-ning-china-masters-super-series-2009',
    winner: 'lin',
    scores: [
      [20, 22],
      [21, 15],
      [7, 21],
    ],
    venue: 'Changzhou, China',
    durationMinutes: 65,
    highlight:
      'The opener went past 20–20 and Lee leveled in the second, but Lin pulled away to win the semifinal decider 21–7.',
  },
  {
    id: 'thomas-cup-2010',
    date: '2010-05-14',
    tournament: 'Thomas Cup',
    round: 'Semifinal',
    bwfEvent: '1807/proton-bwf-thomas-uber-cup-finals-2010',
    winner: 'lin',
    scores: [
      [17, 21],
      [8, 21],
    ],
    venue: 'Stadium Putra, Kuala Lumpur',
    durationMinutes: 48,
    highlight:
      'Lin turned the tables on Lee in their next Thomas Cup semifinal meeting, winning the singles rubber in straight games.',
  },
  {
    id: 'japan-open-2010',
    date: '2010-09-26',
    tournament: 'Japan Open',
    round: 'Final',
    bwfEvent: '1818/japan-super-series-2010',
    winner: 'lee',
    scores: [
      [22, 20],
      [16, 21],
      [21, 17],
    ],
    venue: 'Tokyo Metropolitan Gymnasium',
    durationMinutes: 80,
    highlight:
      'Lee won a 22–20 opener and held off Lin in the third game to claim the Japan Open title.',
  },
  {
    id: 'asian-games-2010',
    date: '2010-11-21',
    tournament: 'Asian Games',
    round: 'Final',
    bwfEvent: '2131/guangzhou-2010-asian-games',
    winner: 'lin',
    scores: [
      [13, 21],
      [21, 15],
      [10, 21],
    ],
    venue: 'Tianhe Gymnasium, Guangzhou',
    highlight:
      'Lee extended the final to a third game, but Lin won it 21–10 to claim his first Asian Games singles gold.',
    source: {
      label: 'Dawn’s report on the Guangzhou final',
      url: 'https://asiangames.dawn.com/2010/11/22/super-dan-powers-past-lee-to-grab-gold.html',
    },
  },
  {
    id: 'korea-open-2011',
    date: '2011-01-30',
    tournament: 'Korea Open',
    round: 'Final',
    bwfEvent: '1457/victor-korea-open',
    winner: 'lin',
    scores: [
      [19, 21],
      [21, 14],
      [16, 21],
    ],
    venue: 'Olympic Gymnastics Arena, Seoul',
    durationMinutes: 74,
    highlight:
      'Lee leveled after a tight opener, but Lin took the deciding game 21–16 to win the Korea Open.',
    source: {
      label: '2011 Korea Open tournament and venue',
      url: 'https://en.wikipedia.org/wiki/2011_Korea_Open_Super_Series_Premier',
    },
  },
  {
    id: 'all-england-2011',
    date: '2011-03-13',
    tournament: 'All England Open',
    round: 'Final',
    bwfEvent: '1458/yonex-all-england-open',
    winner: 'lee',
    scores: [
      [21, 17],
      [21, 17],
    ],
    venue: 'Birmingham, England',
    durationMinutes: 52,
    highlight:
      'Lee defended his All England title by beating Lin 21–17 in both games of the final.',
  },
  {
    id: 'world-championships-2011',
    date: '2011-08-14',
    tournament: 'BWF World Championships',
    round: 'Final',
    bwfEvent: '1750/yonex-bwf-world-championships-2011',
    winner: 'lin',
    scores: [
      [22, 20],
      [14, 21],
      [21, 23],
    ],
    venue: 'Wembley Arena, London',
    durationMinutes: 81,
    highlight:
      'Lee had 2 championship points, but Lin saved both and won the deciding game 23–21 for his fourth world title.',
    source: {
      label: 'BWF retrospective on Lee Chong Wei',
      url: 'https://bwfbadminton.com/news-single/2019/06/14/lee-chong-wei-a-model-of-consistency',
    },
  },
  {
    id: 'hong-kong-open-2011',
    date: '2011-11-19',
    tournament: 'Hong Kong Open',
    round: 'Semifinal',
    bwfEvent: '72/yonex-sunrise-hong-kong-open-2011',
    winner: 'lin',
    scores: [
      [16, 21],
      [14, 21],
    ],
    venue: 'Hong Kong Coliseum',
    durationMinutes: 46,
    highlight:
      'Lin advanced to the Hong Kong Open final without dropping a game to Lee, winning 21–16, 21–14.',
  },
  {
    id: 'china-open-2011',
    date: '2011-11-26',
    tournament: 'China Open',
    round: 'Semifinal',
    bwfEvent: '1461/li-ning-china-open-2011',
    winner: 'lin',
    scores: [
      [21, 19],
      [12, 21],
      [11, 21],
    ],
    venue: 'Yuan Shen Gymnasium, Shanghai',
    durationMinutes: 75,
    highlight:
      'Lee edged the first game 21–19, but Lin won the next 2 by margins of 9 and 10 points.',
  },
  {
    id: 'korea-open-2012',
    date: '2012-01-08',
    tournament: 'Korea Open',
    round: 'Final',
    bwfEvent: '1452/victor-korea-open-2012',
    winner: 'lee',
    scores: [
      [12, 21],
      [21, 18],
      [21, 14],
    ],
    venue: 'Seoul Olympic Gymnasium',
    durationMinutes: 75,
    highlight:
      'Lee avenged the previous year’s Korea Open final defeat by coming back from a game down to take the title.',
  },
  {
    id: 'all-england-2012',
    date: '2012-03-11',
    tournament: 'All England Open',
    round: 'Final',
    bwfEvent: '1453/yonex-all-england-open-badminton-championships-2012',
    winner: 'lin',
    scores: [
      [19, 21],
      [2, 6],
    ],
    status: 'retired',
    venue: 'National Indoor Arena, Birmingham',
    durationMinutes: 31,
    highlight:
      'Lin won the first game and led 6–2 in the second when Lee retired with a shoulder injury.',
    source: {
      label: 'Badzine All England final report',
      url: 'https://www.badzine.net/2012/03/all-england-final-%E2%80%93-asia-and-lin-dan-dominate/',
    },
  },
  {
    id: 'london-2012',
    date: '2012-08-05',
    tournament: 'Olympic Games',
    round: 'Final',
    bwfEvent: '2077/london-2012-olympic-games',
    winner: 'lin',
    scores: [
      [21, 15],
      [10, 21],
      [19, 21],
    ],
    venue: 'Wembley Arena, London',
    durationMinutes: 79,
    videoUrl: 'https://www.youtube.com/watch?v=ytjD4f_I0sc',
    highlight:
      'Lee took the first game and the decider reached 19–19, but Lin won the last 2 points to retain Olympic gold.',
    source: {
      label: 'London 2012 official badminton results book',
      url: 'https://digital.la84.org/digital/api/collection/p17103coll8/id/79903/download',
    },
  },
  {
    id: 'world-championships-2013',
    date: '2013-08-11',
    tournament: 'BWF World Championships',
    round: 'Final',
    bwfEvent: '1586/bwf-world-championships-2013',
    winner: 'lin',
    scores: [
      [21, 16],
      [13, 21],
      [17, 20],
    ],
    status: 'retired',
    venue: 'Tianhe Indoor Stadium, Guangzhou',
    durationMinutes: 94,
    highlight: 'Lee retired with cramps at 17–20 in the decider, giving Lin his fifth world title.',
    source: {
      label: 'BWF Guangzhou final report',
      url: 'https://bwfworldchampionships.bwfbadminton.com/news-single/2013/08/11/wang-lao-ji-bwf-world-championships-2013-day-7-lin-dans-high-five-intanon-triumphs',
    },
  },
  {
    id: 'asian-games-2014',
    date: '2014-09-28',
    tournament: 'Asian Games',
    round: 'Semifinal',
    bwfEvent: '2184/17th-asian-games-2014',
    winner: 'lin',
    scores: [
      [20, 22],
      [21, 12],
      [9, 21],
    ],
    venue: 'Gyeyang Gymnasium, Incheon',
    durationMinutes: 72,
    highlight:
      'Lee won the second game convincingly, but Lin took the third 21–9 to move into the Asian Games final.',
  },
  {
    id: 'japan-open-2015',
    date: '2015-09-10',
    tournament: 'Japan Open',
    round: 'Round of 16',
    bwfEvent: '2281/yonex-open-japan',
    winner: 'lin',
    scores: [
      [17, 21],
      [10, 21],
    ],
    venue: 'Tokyo Metropolitan Gymnasium',
    durationMinutes: 47,
    highlight:
      'They met earlier than usual in Tokyo: Lin gave up 10 points in the second game to reach the quarterfinals.',
  },
  {
    id: 'china-open-2015',
    date: '2015-11-14',
    tournament: 'China Open',
    round: 'Semifinal',
    bwfEvent: '2285/thaihot-china-open',
    winner: 'lee',
    scores: [
      [17, 21],
      [21, 19],
      [21, 19],
    ],
    venue: 'Haixia Olympic Sports Center, Fuzhou',
    durationMinutes: 92,
    highlight:
      'Lee earned his first win over Lin since 2012 by taking the last 2 games 21–19 after losing the opener.',
    source: {
      label: 'BWF China Open semifinal report',
      url: 'https://bwfbadminton.com/news-single/2015/11/14/lee-downs-lin-in-thriller-day-5-thaihot-china-open-2015',
    },
  },
  {
    id: 'asia-championships-2016',
    date: '2016-04-30',
    tournament: 'Badminton Asia Championships',
    round: 'Semifinal',
    bwfEvent: '2501/dong-feng-citroen-badminton-asia-championships-2016',
    winner: 'lee',
    scores: [
      [22, 20],
      [15, 21],
      [21, 4],
    ],
    venue: 'Wuhan Sports Center Gymnasium',
    durationMinutes: 71,
    highlight:
      'After the first 2 games were split, Lee swept the decider 21–4 to reach the final in Wuhan.',
    source: {
      label: 'BWF Asia Championships semifinal report',
      url: 'https://bwfbadminton.com/news-single/2016/04/30/fukumanyonao-win-161-minute-epic-day-5-dong-feng-citroen-badminton-asia-championships',
    },
  },
  {
    id: 'rio-2016',
    date: '2016-08-19',
    tournament: 'Olympic Games',
    round: 'Semifinal',
    bwfEvent: '2595/rio-2016-olympic-games',
    winner: 'lee',
    scores: [
      [15, 21],
      [21, 11],
      [22, 20],
    ],
    venue: 'Riocentro Pavilion 4, Rio de Janeiro',
    durationMinutes: 83,
    videoUrl: 'https://www.youtube.com/watch?v=Hf-n1yfd8II',
    highlight:
      'Lee recovered from a game down and took the final 2 points at 20–20 to beat Lin for the first time at the Olympics.',
    source: {
      label: 'BWF Rio semifinal report',
      url: 'https://olympics.bwfbadminton.com/news-single/2016/08/19/lin-dan-dethroned-mens-singles-semi-finals-rio-2016',
    },
  },
  {
    id: 'malaysia-open-2017',
    date: '2017-04-09',
    tournament: 'Malaysia Open',
    round: 'Final',
    bwfEvent: '2654/celcom-axiata-malaysia-open',
    winner: 'lin',
    scores: [
      [19, 21],
      [14, 21],
    ],
    venue: 'Stadium Perpaduan, Kuching',
    durationMinutes: 55,
    highlight:
      'Lin beat Lee in straight games to win his first Malaysia Open title, 12 years after losing their first final there.',
    source: {
      label: 'BWF Malaysia Open final report',
      url: 'https://bwfbadminton.com/news-single/2017/04/09/lin-tai-reign-celcom-axiata-malaysia-open-2017-singles-finals',
    },
  },
  {
    id: 'asia-championships-2017',
    date: '2017-04-29',
    tournament: 'Badminton Asia Championships',
    round: 'Semifinal',
    bwfEvent: '2704/badminton-asia-championships-2017',
    winner: 'lin',
    scores: [
      [13, 21],
      [15, 21],
    ],
    venue: 'Wuhan Sports Center Gymnasium',
    durationMinutes: 52,
    highlight:
      'Back in Wuhan for a repeat of the previous year’s semifinal, Lin beat defending champion Lee in straight games.',
    source: {
      label: 'BWF Asia Championships semifinal report',
      url: 'https://bwfbadminton.com/news-single/2017/04/30/luhuang-on-a-roll-badminton-asia-championships-2017-day-5',
    },
  },
  {
    id: 'birmingham-2018',
    date: '2018-03-16',
    tournament: 'All England Open',
    round: 'Quarterfinal',
    bwfEvent: '3141/yonex-all-england-open-2018',
    winner: 'lin',
    scores: [
      [16, 21],
      [17, 21],
    ],
    venue: 'Arena Birmingham',
    durationMinutes: 52,
    videoUrl: 'https://www.youtube.com/watch?v=NVluiq7hLg8',
    highlight:
      'Lin won their 40th and final meeting in straight games, ending the rivalry with a 28–12 lead.',
    source: {
      label: 'BWF All England quarterfinal report',
      url: 'https://bwfworldtour.bwfbadminton.com/news-single/2018/03/16/deja-vu-for-lin-dan-day-3-yonex-all-england-open-2018',
    },
  },
];

export const matches: readonly Match[] = entries.map(
  ({ date, bwfEvent, scores, source, venue, durationMinutes, status, ...match }, index) => ({
    ...match,
    meetingNumber: index + 1,
    year: typeof date === 'number' ? date : Number(date.slice(0, 4)),
    dateIso: typeof date === 'number' ? null : date,
    venue: venue ?? null,
    durationMinutes: durationMinutes ?? null,
    status: status ?? 'completed',
    games: scores.map(([lee, lin]) => ({ lee, lin })),
    sources: [
      ...(source ? [source] : []),
      {
        label: 'BWF tournament archive',
        url: `https://bwfbadminton.com/tournament/${bwfEvent}/results/podium`,
      },
      bwfHeadToHead,
    ],
  }),
);
