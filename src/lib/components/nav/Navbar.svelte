<script lang="ts">
  import { onMount } from 'svelte';
  import { afterNavigate } from '$app/navigation';
  import { page } from '$app/stores';
  import WalletButton from './WalletButton.svelte';
  import NavDrawer from './NavDrawer.svelte';
  import QuickNavButton from './QuickNavButton.svelte';
  import { sitePages } from '$lib/nav/navMenu';

  let menuOpen = false;
  let quickNav: QuickNavButton;

  function closeMenu() {
    menuOpen = false;
  }

  // The back button changes the page without a tap in the menu
  afterNavigate(closeMenu);

  function handleScroll() {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;

    if (window.scrollY === 0) {
      navbar.style.paddingTop = '25px';
      navbar.style.height = '112px';
    } else {
      navbar.style.paddingTop = '0';
      navbar.style.height = '87px';
    }
  }

  onMount(() => {
    // Add scroll listener
    document.addEventListener('scroll', handleScroll);

    return () => {
      document.removeEventListener('scroll', handleScroll);
    };
  });
</script>

<div id="navbar"
  class="z-10 fixed items-center w-full h-[112px]"
  style="padding-top:25px; background: var(--background); transition: all 0.5s ease;"
>
  <div class="flex relative items-center justify-between nav-container">
    <!-- Logo -->
    <a href="/" class="logo-wrapper">
      <img class="mew-logo" src="logo.png" alt="Mew Finance">
    </a>

    <!-- Desktop Navigation Links (on phones they are in the menu) -->
    <ul class="gap-x-4 d-none d-md-flex nav-links" style="position: absolute; left: 50%; transform: translateX(-50%);">
      {#each sitePages as { label, url }}
        <li class="text-lg" class:active={$page.route.id === url}><a href={url}>{label}</a></li>
      {/each}
    </ul>

    <!-- Wallet and phone menu buttons -->
    <div class="flex items-center gap-4" style="margin-left: auto; flex: 0 1 auto;">
      <WalletButton />
      <button
        type="button"
        class="menu-btn d-md-none"
        aria-label="Open menu"
        aria-expanded={menuOpen}
        on:click={() => quickNav.toggleMenu()}
      >
        <i class="fa-solid fa-bars"></i>
      </button>
    </div>
  </div>
</div>

<!-- Navigation Drawer -->
<NavDrawer isOpen={menuOpen} on:close={closeMenu} />

<!-- Quick Navigation Button -->
<QuickNavButton bind:this={quickNav} bind:menuOpen />

<style>
  .nav-links > li > a {
    display: inline-block;
    width: 100% !important;
    text-align: center;
    white-space: nowrap;
  }

  @media (max-width: 1023px) {
    /* Sit between the logo and the wallet button instead of centring over them. */
    .nav-links {
      column-gap: 0.75rem;
      position: static !important;
      transform: none !important;
      margin: 0 auto;
    }

    .nav-links > li {
      font-size: 1rem;
    }
  }

  .nav-container {
    padding: 15px;
    position: relative;
    margin-left: auto;
    margin-right: auto;
    padding-right: 15px;
    padding-left: 15px;
    width: 1140px;
    max-width: 100%;
  }

  /* Logo Wrapper */
  .logo-wrapper {
    display: flex;
    align-items: center;
    flex: 0 1 auto;
    margin-right: auto;
    text-decoration: none;
  }

  /* Logo Image */
  .mew-logo {
    height: 57px;
    width: auto;
    transition: transform 0.2s ease;
  }

  .logo-wrapper:hover .mew-logo {
    transform: scale(1.05);
  }

  /* 44px to tap; the side margins keep the icon level with the page edge */
  .menu-btn {
    width: 44px;
    height: 44px;
    margin: 0 -10px;
    font-size: 28px;
    color: white;
  }

  .menu-btn:hover {
    color: var(--main-color);
  }

  /* Mobile */
  @media (max-width: 768px) {
    .mew-logo {
      height: 48px;
      object-fit: contain;
    }
  }
</style>
