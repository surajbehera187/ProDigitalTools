// script.js (ProDigitalTools Template)

// ---- Hamburger menu ----
const hamburger = document.querySelector(".hamburger");
const nav = document.querySelector(".main-nav");
if (hamburger) {
  hamburger.addEventListener("click", () => {
    const expanded = hamburger.getAttribute("aria-expanded") === "true" || false;
    hamburger.setAttribute("aria-expanded", !expanded);
    nav.classList.toggle("open");
  });
}

// ---- Nested Tabs Logic for Plans ----
const primaryTabs = document.querySelectorAll(".tabbar-primary .tab");
const secondaryTabs = document.querySelectorAll(".tabbar-secondary .tab");
const primaryPanes = document.querySelectorAll(".plans > .container > .tabpane");
const allInnerPanes = document.querySelectorAll(".plans .tabpane .tabpane");

function activateTab(targetTab, tabList) {
  // Deactivate all tabs in the list
  tabList.forEach(t => t.classList.remove("active"));
  // Activate the clicked tab
  targetTab.classList.add("active");
}

function updatePrimaryPanes(targetId) {
  // Deactivate all primary panes
  primaryPanes.forEach(p => p.classList.remove("active"));
  // Activate the target primary pane
  const targetPane = document.getElementById(targetId);
  if (targetPane) {
    targetPane.classList.add("active");
    
    // Auto-activate the first secondary tab inside the new primary pane
    const firstSecondaryTab = targetPane.querySelector(".tabbar-secondary .tab");
    if (firstSecondaryTab) {
      activateTab(firstSecondaryTab, targetPane.querySelectorAll(".tabbar-secondary .tab"));
      updateInnerPanes(firstSecondaryTab.dataset.tab, targetPane.querySelectorAll(".tabpane .tabpane"));
    }
  }
}

function updateInnerPanes(targetId, paneList) {
  // Deactivate all inner panes within the current primary pane
  paneList.forEach(p => p.classList.remove("active"));
  // Activate the target inner pane
  const targetInnerPane = document.getElementById(targetId);
  if (targetInnerPane) {
    targetInnerPane.classList.add("active");
  }
}

// 1. Primary Tab Listener (AI / OTT)
primaryTabs.forEach(tab => {
  tab.addEventListener("click", () => {
    activateTab(tab, primaryTabs);
    updatePrimaryPanes(tab.dataset.tab);
  });
});

// 2. Secondary Tab Listener (ChatGPT, Netflix, etc.)
secondaryTabs.forEach(tab => {
  tab.addEventListener("click", () => {
    // Find the closest primary pane ancestor to limit scope
    const currentPrimaryPane = tab.closest(".tabpane");
    const currentSecondaryTabs = currentPrimaryPane.querySelectorAll(".tabbar-secondary .tab");
    const currentInnerPanes = currentPrimaryPane.querySelectorAll(".tabpane");

    activateTab(tab, currentSecondaryTabs);
    updateInnerPanes(tab.dataset.tab, currentInnerPanes);
  });
});


// Initial setup: Ensure the correct panes are shown on load
window.addEventListener("DOMContentLoaded", () => {
  // Find and activate the first primary tab and its content
  const initialPrimaryTab = document.querySelector(".tabbar-primary .tab.active");
  if (initialPrimaryTab) {
    updatePrimaryPanes(initialPrimaryTab.dataset.tab);
  }
});