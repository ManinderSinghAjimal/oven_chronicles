import { computed } from 'vue'
import { useMediaQuery } from '@vueuse/core'

/**
 * Reactive breakpoint helper (mobile-first).
 *
 * Usage:
 *   const { isMobile, isDesktop } = useBreakpoint()
 */
export function useBreakpoint() {
  const isMobile = useMediaQuery('(max-width: 767px)')
  const isTablet = useMediaQuery('(min-width: 768px) and (max-width: 1023px)')
  const isDesktop = useMediaQuery('(min-width: 1024px)')

  return {
    isMobile,
    isTablet,
    isDesktop,
    // Combined "not desktop" for header collapse decisions.
    isSmallScreen: computed(() => isMobile.value || isTablet.value),
  }
}

export default useBreakpoint
