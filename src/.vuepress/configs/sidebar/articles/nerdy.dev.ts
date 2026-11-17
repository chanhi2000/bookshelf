import type { SidebarInfoTemplate, SidebarInfoSubgroupTemplate, SidebarYeargroupTemplate } from ".";

const NOTES: SidebarInfoSubgroupTemplate = {
  text: 'Notes',
  collapsible: true,
  icon: 'fas fa-file-lines',
  subPath: 'notes',
  children: [
    // END: 2018
    // END: 2019
    // END: 2020
    // END: 2021
    // END: 2022
    // END: 2023
    "text-box-ftw", // 2024-08-29
    // END: 2024
    // END: 2025
    // END: 2026
  ],
}

const Y2026: SidebarYeargroupTemplate = {
  text: '2026',
  collapsible: true,
  children: [
    // END: 2026
  ]
}

const Y2025: SidebarYeargroupTemplate = {
  text: '2025',
  collapsible: true,
  children: [
    // END: 2025
    "adjust-perceived-typepace-weight-for-dark-mode-without-layout-shift", // 2025-11-30
  ]
}

const Y2024: SidebarYeargroupTemplate = {
  text: '2024',
  collapsible: true,
  children: [
    // END: 2024
    "text-box-ftw", // 2024
  ]
}

export const template: SidebarInfoTemplate = {
  name: 'nerdy.dev',
  faviconPath: 'https://nerdy.dev/favicon.svg',
  linksMap: new Map([
    [
    "js", [
      // END: 2024js
      // END: 2025js
      // END: js
    ]],[
    "css", [
      // END: 2024css
      "adjust-perceived-typepace-weight-for-dark-mode-without-layout-shift", // 2025-11-30
      // END: 2025css
      // END: css
    ]],[
    "all", [
      NOTES,
      Y2026,
      Y2025,
    ]]
  ])
}
