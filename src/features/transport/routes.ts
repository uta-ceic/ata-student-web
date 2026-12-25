/** Public transport links to a campus. Without a home address the map app picks the start. */
export function routes(campusAddress: string, homeAddress: string) {
  const to = encodeURIComponent(campusAddress)
  const home = homeAddress.trim() && encodeURIComponent(homeAddress.trim())
  return [
    { name: 'Google Maps', hint: 'Buses, trams, metro', href: `https://www.google.com/maps/dir/?api=1&destination=${to}&travelmode=transit${home ? `&origin=${home}` : ''}` },
    { name: 'Apple Maps', hint: 'Best on iPhone and Mac', href: `https://maps.apple.com/?daddr=${to}&dirflg=r${home ? `&saddr=${home}` : ''}` },
    { name: 'Jakdojade', hint: 'Warsaw city transport', href: `https://jakdojade.pl/warszawa/trasa/?tn=${to}${home ? `&fn=${home}` : ''}` },
  ]
}
