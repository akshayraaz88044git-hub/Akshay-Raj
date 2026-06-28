import { CommunityIssue, AnalysisResult } from './types';

export const INITIAL_ISSUES: CommunityIssue[] = [
  {
    id: "ISS-001",
    title: "Broken Streetlight on Elm St",
    category: "Utilities",
    area: "Westside Residential",
    status: "Resolved",
    priority: "Medium",
    dateReported: "2026-01-12",
    dateResolved: "2026-01-15",
    description: "The street light at the corner of 4th and Elm is flickering and completely shuts off after 9 PM. Creates a public safety hazard for pedestrians."
  },
  {
    id: "ISS-002",
    title: "Major Pothole near Westside High School",
    category: "Transportation",
    area: "Westside Residential",
    status: "Resolved",
    priority: "High",
    dateReported: "2026-01-20",
    dateResolved: "2026-01-24",
    description: "A deep pothole has formed right in front of the Westside High School entrance. Cars are swerving into oncoming traffic to avoid it."
  },
  {
    id: "ISS-003",
    title: "Water Main Leak at Industrial Park",
    category: "Utilities",
    area: "Industrial Sector",
    status: "Resolved",
    priority: "High",
    dateReported: "2026-02-05",
    dateResolved: "2026-02-07",
    description: "Substantial water leaking through the sidewalk crack on Commerce Way. Flooding is starting to block the warehouse entrance."
  },
  {
    id: "ISS-004",
    title: "Overflowing Public Trash Bin",
    category: "Sanitation",
    area: "Eastside Waterfront",
    status: "Resolved",
    priority: "Low",
    dateReported: "2026-02-14",
    dateResolved: "2026-02-18",
    description: "Trash can on the pier walk is overflowing, scattering plastic wrappers and food waste into the marina."
  },
  {
    id: "ISS-005",
    title: "Illegal Dumping in Northside Woods",
    category: "Sanitation",
    area: "Northside Suburbs",
    status: "In Progress",
    priority: "Medium",
    dateReported: "2026-03-02",
    description: "Someone left several old tires and construction debris along the walking path entry on Oak Ridge Road."
  },
  {
    id: "ISS-006",
    title: "Traffic Signal Malfunction",
    category: "Transportation",
    area: "Downtown Core",
    status: "Resolved",
    priority: "Critical",
    dateReported: "2026-03-10",
    dateResolved: "2026-03-10",
    description: "The lights at 5th Ave and Broad St are flashing red in all directions, causing massive delays and unsafe gridlock."
  },
  {
    id: "ISS-007",
    title: "Graffiti on Public Community Center",
    category: "Parks & Recreation",
    area: "Downtown Core",
    status: "Resolved",
    priority: "Low",
    dateReported: "2026-03-25",
    dateResolved: "2026-03-29",
    description: "Graffiti painted on the brick side wall of the community library. Needs cleaning or paint-over."
  },
  {
    id: "ISS-008",
    title: "Clogged Storm Drain Flooding Road",
    category: "Utilities",
    area: "Eastside Waterfront",
    status: "Resolved",
    priority: "High",
    dateReported: "2026-04-03",
    dateResolved: "2026-04-05",
    description: "Storm sewer grates are completely covered in wet leaves and debris. Normal rain is causing water to pond over 6 inches deep on the roadway."
  },
  {
    id: "ISS-009",
    title: "Dead Tree Overhanging Main Street",
    category: "Parks & Recreation",
    area: "Northside Suburbs",
    status: "Resolved",
    priority: "High",
    dateReported: "2026-04-18",
    dateResolved: "2026-04-22",
    description: "A large dead oak limb is cracking and hanging low over the westbound lane of Main Street. Winds could blow it down onto vehicles."
  },
  {
    id: "ISS-010",
    title: "Damaged Playground Swings",
    category: "Parks & Recreation",
    area: "Westside Residential",
    status: "Resolved",
    priority: "Medium",
    dateReported: "2026-04-29",
    dateResolved: "2026-05-04",
    description: "Two of the swing chains are broken at Miller Park. Children are attempting to climb them, creating a fall risk."
  },
  {
    id: "ISS-011",
    title: "Missing Stop Sign",
    category: "Transportation",
    area: "Northside Suburbs",
    status: "Resolved",
    priority: "Critical",
    dateReported: "2026-05-02",
    dateResolved: "2026-05-03",
    description: "The stop sign at the intersection of Pine St and 12th Ave was knocked down by a delivery truck. Unsafe blind crossing."
  },
  {
    id: "ISS-012",
    title: "Sidewalk Cracks and Trip Hazard",
    category: "Transportation",
    area: "Downtown Core",
    status: "In Progress",
    priority: "Medium",
    dateReported: "2026-05-15",
    description: "Tree roots have buckled the concrete sidewalk outside the bakery, raising it by 3 inches. Saw multiple elderly citizens trip."
  },
  {
    id: "ISS-013",
    title: "Loud Ventilation Noise at Night",
    category: "Environment",
    area: "Industrial Sector",
    status: "In Progress",
    priority: "Low",
    dateReported: "2026-05-22",
    description: "A high-pitched mechanical squealing from a rooftop blower unit on factory facility #3 runs all night, violating neighborhood noise limits."
  },
  {
    id: "ISS-014",
    title: "Invasive Aquatic Weed Growth",
    category: "Environment",
    area: "Eastside Waterfront",
    status: "Open",
    priority: "Medium",
    dateReported: "2026-06-01",
    description: "Dense mats of milfoil weed are spreading across the public swimming cove, wrapping around paddles and choking native vegetation."
  },
  {
    id: "ISS-015",
    title: "Vandalism at Waterfront Dock",
    category: "Parks & Recreation",
    area: "Eastside Waterfront",
    status: "Resolved",
    priority: "Medium",
    dateReported: "2026-06-08",
    dateResolved: "2026-06-12",
    description: "Safety ladders and life ring mountings on the public dock have been unbolted and thrown into the water. Needs replacement."
  },
  {
    id: "ISS-016",
    title: "Unpermitted Air Discharges",
    category: "Environment",
    area: "Industrial Sector",
    status: "Open",
    priority: "High",
    dateReported: "2026-06-15",
    description: "Dark yellow-brown smoke plumes exiting stack 4B around midnight. Strong chemical sulfur smell carrying over to Westside homes."
  },
  {
    id: "ISS-017",
    title: "Faded Pedestrian Crosswalk",
    category: "Transportation",
    area: "Downtown Core",
    status: "Resolved",
    priority: "Medium",
    dateReported: "2026-06-19",
    dateResolved: "2026-06-25",
    description: "The white stripes on the busy crosswalk between the public library and transit station are nearly invisible. Drivers do not yield."
  },
  {
    id: "ISS-018",
    title: "Water Pressure Drop in District 4",
    category: "Utilities",
    area: "Northside Suburbs",
    status: "Resolved",
    priority: "High",
    dateReported: "2026-06-20",
    dateResolved: "2026-06-21",
    description: "Multiple houses reporting water pressure dropping to a trickle during morning hours. May indicate a main pressure valve failure."
  }
];

export const INITIAL_ANALYSIS: AnalysisResult = {
  keyStatistics: {
    totalIssues: 18,
    resolvedIssues: 13,
    inProgressIssues: 3,
    openIssues: 2,
    averageResolutionDays: 3.4,
    priorityBreakdown: {
      critical: 2,
      high: 6,
      medium: 7,
      low: 3
    }
  },
  resolutionRate: {
    overallRate: 72.2,
    byCategory: [
      { category: "Utilities", rate: 100 },
      { category: "Transportation", rate: 80 },
      { category: "Sanitation", rate: 50 },
      { category: "Parks & Recreation", rate: 100 },
      { category: "Environment", rate: 0 }
    ],
    byPriority: [
      { priority: "Critical", rate: 100 },
      { priority: "High", rate: 66.7 },
      { priority: "Medium", rate: 71.4 },
      { priority: "Low", rate: 66.7 }
    ],
    summaryText: "Resolution rates are excellent in core public infrastructure, achieving 100% resolution for critical safety hazards and utility failures. Environmental issues, however, are lagging with active cases currently open in the industrial sector and shoreline ecosystems due to complex multi-agency approvals."
  },
  areaWiseInsights: [
    {
      areaName: "Westside Residential",
      issueCount: 3,
      resolvedCount: 3,
      primaryCategory: "Transportation / Utilities",
      statusColor: "emerald",
      aiInsightText: "Superb municipal turnaround. All reports—including high-priority school zone road hazards and playground maintenance—were closed within a 3 to 5-day window, maintaining high trust."
    },
    {
      areaName: "Downtown Core",
      issueCount: 4,
      resolvedCount: 3,
      primaryCategory: "Transportation",
      statusColor: "amber",
      aiInsightText: "Extremely heavy pedestrian activity drives frequent transit and safety issues. The critical traffic light failure was resolved in under 24 hours. Buckled sidewalks remain active under state maintenance queues."
    },
    {
      areaName: "Northside Suburbs",
      issueCount: 4,
      resolvedCount: 3,
      primaryCategory: "Utilities / Environment",
      statusColor: "emerald",
      aiInsightText: "Suburban zones showed strong recovery on critical events like missing stop signs. Active cases are centered on illegal trash dumping on forest preserves, requiring enhanced law enforcement patrols."
    },
    {
      areaName: "Eastside Waterfront",
      issueCount: 4,
      resolvedCount: 3,
      primaryCategory: "Parks & Sanitation",
      statusColor: "amber",
      aiInsightText: "Highly seasonal and public-facing. Swift resolution of waterfront dock safety vandalism and drainage, but long-term environmental concerns like aquatic weed blooms are stuck in funding review cycles."
    },
    {
      areaName: "Industrial Sector",
      issueCount: 3,
      resolvedCount: 1,
      primaryCategory: "Environment",
      statusColor: "rose",
      aiInsightText: "A primary challenge area. Heavy chemical emissions and nighttime noise violations represent severe environmental health issues that are currently lingering, requiring prompt regulatory intervention."
    }
  ],
  monthlyTrends: [
    {
      month: "January 2026",
      reportedCount: 2,
      resolvedCount: 2,
      trendDescription: "Winter road wear and standard lighting maintenance predominated. Turnaround times were optimized at 3.5 days average."
    },
    {
      month: "February 2026",
      reportedCount: 2,
      resolvedCount: 2,
      trendDescription: "High-impact water leak successfully managed with zero downtime to surrounding businesses. Sanitation overflow resolved swiftly."
    },
    {
      month: "March 2026",
      reportedCount: 3,
      resolvedCount: 2,
      trendDescription: "Moderate bump in citizen reports. Core traffic control systems recovered immediately, while forest dumping response began."
    },
    {
      month: "April 2026",
      reportedCount: 3,
      resolvedCount: 3,
      trendDescription: "Spring rain led to drain clogging. The seasonal maintenance teams successfully flushed all major waterways and trimmed hazardous overhanging limbs."
    },
    {
      month: "May 2026",
      reportedCount: 3,
      resolvedCount: 2,
      trendDescription: "Playground safety signs replaced immediately. Walkway tripping hazards logged and transferred to heavy machinery scheduling."
    },
    {
      month: "June 2026",
      reportedCount: 5,
      resolvedCount: 2,
      trendDescription: "Substantial increase in environmental and outdoor-recreation reports due to summer heat. Active cases include industrial stack leaks and beach aquatic weed blooms."
    }
  ],
  improvementRecommendations: [
    {
      id: "REC-001",
      title: "Establish Industrial Air & Noise Fence Sensors",
      area: "Industrial Sector",
      priority: "High",
      impactScore: 9,
      effortScore: 5,
      estimatedCost: "$$",
      actionableSteps: [
        "Procure and deploy 4 low-cost optical particulate monitors along the buffer fence line.",
        "Integrate automated real-time alerts directly into the environmental health dispatcher console.",
        "Coordinate with facility managers on voluntary midnight shutdown thresholds for major fans."
      ],
      benefitDescription: "Will eliminate late-night unpermitted smoke discharges and reduce neighborhood complaints by up to 85% by providing instant enforcement data."
    },
    {
      id: "REC-002",
      title: "Targeted Shoreline Aquatic Harvesting",
      area: "Eastside Waterfront",
      priority: "Medium",
      impactScore: 7,
      effortScore: 3,
      estimatedCost: "$",
      actionableSteps: [
        "Deploy a seasonal shoreline mechanical harvester for the high-intensity swim cove.",
        "Enlist community high school environment clubs to map weed density weekly using drones."
      ],
      benefitDescription: "Ensures tourist season swimming safety while preserving waterfront economic value and minimizing weed entanglements."
    },
    {
      id: "REC-003",
      title: "Proactive School & Library Transit Audits",
      area: "Downtown & Westside",
      priority: "High",
      impactScore: 8,
      effortScore: 4,
      estimatedCost: "$",
      actionableSteps: [
        "Audit striping visibility twice annually within 500 meters of schools, senior homes, and libraries.",
        "Transition painted crosswalks to long-life thermo-plastic materials during next resurfacing."
      ],
      benefitDescription: "Prevents critical signal outages and traffic-pedestrian near-misses before citizen complaints are even triggered."
    }
  ]
};
