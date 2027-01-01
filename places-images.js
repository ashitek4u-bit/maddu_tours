export const PLACE_IMAGES = {
  "nine-arches": {
    img: "./images/nine-arches.webp",
    fallbackImg: "./images/ella-default.webp"
  },
  "little-adams-peak": {
    img: "./images/little-adams-peak.webp",
    fallbackImg: "./images/ella-default.webp"
  },
  "ravana-falls": {
    img: "./images/ravana-falls.webp",
    fallbackImg: "./images/ella-default.webp"
  },
  "ella-rock": {
    img: "./images/ella-rock.webp",
    fallbackImg: "./images/ella-default.webp"
  },
  "kumbalwela-ridge": {
    img: "./images/kumbalwela-ridge.webp",
    fallbackImg: "./images/kumbalwela-default.webp"
  },
  "dowa-temple": {
    img: "./images/dowa-temple.webp",
    fallbackImg: "./images/kumbalwela-default.webp"
  }
};

export function applyPlaceImages(places, customMap = PLACE_IMAGES) {
  return places.map((place) => {
    const custom = customMap[place.id];
    if (!custom) return place;
    return {
      ...place,
      img: custom.img || place.img,
      fallbackImg: custom.fallbackImg || place.fallbackImg
    };
  });
}
