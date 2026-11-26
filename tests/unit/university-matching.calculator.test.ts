import { describe, it, expect } from 'vitest';
import {
  UniversityMatchingCalculator,
  UniversityCapabilityData,
} from '../../src/modules/matching/university-matching.calculator';
import { GeospatialUtil } from '../../src/common/utils/geospatial';

describe('UniversityMatchingCalculator Unit Tests', () => {
  const challenge = {
    domain: 'Water Management',
    subdomain: 'Rural Drinking Water',
    requiredExpertise: ['Civil Engineering', 'Water Resources', 'IoT Monitoring', 'GIS'],
    district: 'Lucknow',
    latitude: 26.8467,
    longitude: 80.9462,
  };

  const universities: UniversityCapabilityData[] = [
    {
      id: 'univ-iit-kanpur',
      name: 'Indian Institute of Technology, Kanpur',
      district: 'Kanpur Nagar', // Neighboring district (~80km)
      latitude: 26.5123,
      longitude: 80.2329,
      departments: [
        { id: 'd1', name: 'Department of Civil and Environmental Engineering', code: 'CIVIL' },
      ],
      facultyProfiles: [
        {
          id: 'f1',
          designation: 'Associate Professor',
          expertiseAreas: ['Civil Engineering', 'Water Resources', 'IoT Monitoring', 'GIS'],
          researchInterests: ['Rural Groundwater Scarcity'],
          previousDeploymentCount: 4,
          publicationCount: 32,
        },
      ],
      laboratories: [
        {
          id: 'l1',
          name: 'Water Resources & IoT Systems Research Centre',
          capabilities: ['Water quality assessment', 'IoT telemetry testbench'],
          equipmentList: ['Spectrophotometer', 'Pressure Transducers'],
        },
      ],
      verifiedSuccessCount: 3,
    },
    {
      id: 'univ-mnnit-allahabad',
      name: 'Motilal Nehru National Institute of Technology, Allahabad',
      district: 'Prayagraj', // Further (~200km)
      latitude: 25.4358,
      longitude: 81.8463,
      departments: [
        { id: 'd2', name: 'Department of Mechanical Engineering', code: 'MECH' },
      ],
      facultyProfiles: [
        {
          id: 'f2',
          designation: 'Assistant Professor',
          expertiseAreas: ['Materials Science'],
          researchInterests: ['Corrosion'],
          previousDeploymentCount: 0,
          publicationCount: 5,
        },
      ],
      laboratories: [],
      verifiedSuccessCount: 0,
    },
  ];

  it('should rank university with matched departments, faculty, and labs ahead of unmatched', () => {
    const results = UniversityMatchingCalculator.rankUniversities(challenge, universities);

    expect(results).toHaveLength(2);
    expect(results[0].universityId).toBe('univ-iit-kanpur');
    expect(results[0].rank).toBe(1);
    expect(results[1].universityId).toBe('univ-mnnit-allahabad');
    expect(results[1].rank).toBe(2);

    expect(results[0].totalScore).toBeGreaterThan(results[1].totalScore);
    expect(results[0].factorBreakdown).toHaveLength(6);
    expect(results[0].whyRecommended).toContain('Departments');
    expect(results[0].whyRecommended).toContain('Faculty Expertise');
  });

  it('should calculate score coverage indicator correctly when laboratory data is missing', () => {
    const results = UniversityMatchingCalculator.rankUniversities(challenge, universities);
    const iitCoverage = results[0].scoreCoverage;
    const mnnitCoverage = results[1].scoreCoverage;

    expect(iitCoverage).toBe(1.0); // Full coverage (faculty, dept, labs available)
    expect(mnnitCoverage).toBeLessThan(1.0); // Missing labs -> lower coverage
  });

  it('should score geographic suitability higher for same or adjacent district', () => {
    const sameDistrictScore = GeospatialUtil.scoreGeographicSuitability(
      26.85, 80.95, 'Lucknow',
      26.84, 80.94, 'Lucknow'
    );
    const nearbyScore = GeospatialUtil.scoreGeographicSuitability(
      26.85, 80.95, 'Lucknow',
      26.93, 81.19, 'Barabanki'   // ~23 km from Lucknow centre → scores 95
    );
    const farScore = GeospatialUtil.scoreGeographicSuitability(
      26.85, 80.95, 'Lucknow',
      28.61, 77.20, 'New Delhi'
    );

    expect(sameDistrictScore).toBe(100);
    expect(nearbyScore).toBeGreaterThanOrEqual(85);
    expect(farScore).toBeLessThanOrEqual(30);
  });
});

