interface PlausibleWindow extends Window {
    plausible?: (eventName: string, options?: { props?: Record<string, string> }) => void;
  }
  
  declare const window: PlausibleWindow;
  
  export const trackEvent = (
    eventName: string, 
    props?: Record<string, string>
  ) => {
    if (typeof window.plausible !== 'undefined') {
      window.plausible(eventName, { props });
    }
  };
  