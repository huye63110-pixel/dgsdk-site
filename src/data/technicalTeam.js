// Keep the visible byline and the article author in sync. The publisher is
// the organization already identified in Layout, not a separate local listing.
const companyId = 'https://www.dg-sdk.com/#organization';
export const technicalTeam = {
  '@type': 'Organization',
  name: 'Shidike Technical Team',
  url: 'https://www.dg-sdk.com/about',
  parentOrganization: { '@id': companyId },
};
export const technicalCredits = {
  author: technicalTeam,
  publisher: {
    '@type': 'Organization',
    '@id': companyId,
    name: 'Shidike',
    legalName: 'Dongguan Shidike Intelligent Equipment Co., Ltd.',
    url: 'https://www.dg-sdk.com',
  },
};
