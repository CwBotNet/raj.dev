/**
 * Scrolls to a specific element on the page smoothly without updating the URL hash.
 * @param id The HTML ID of the element to scroll to (with or without the '#' prefix).
 */
export const scrollToSection = (id: string) => {
  const elementId = id.startsWith("#") ? id.substring(1) : id;
  const element = document.getElementById(elementId);
  
  if (element) {
    // Get the navbar height to offset the scroll (approx 70px)
    const offset = 70;
    const bodyRect = document.body.getBoundingClientRect().top;
    const elementRect = element.getBoundingClientRect().top;
    const elementPosition = elementRect - bodyRect;
    const offsetPosition = elementPosition - offset;

    window.scrollTo({
      top: offsetPosition,
      behavior: "smooth",
    });
  }
};
