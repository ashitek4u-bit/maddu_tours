export const PLACE_IMAGES = {
  "nine-arches": {
    img: "./nine-arches.webp",
    fallbackImg: "./little-adams-peak.webp"
  },
  "little-adams-peak": {
    img: "./little-adams-peak.webp",
    fallbackImg: "./nine-arches.webp"
  },
  "ravana-falls": {
    img: "./ravana-falls.webp",
    fallbackImg: "./nine-arches.webp"
  },
  "ella-rock": {
    img: "./ella-rock.webp",
    fallbackImg: "./little-adams-peak.webp"
  },
  "kumbalwela-ridge": {
    img: "./kumbalwela-ridge.webp",
    fallbackImg: "./dowa-temple.webp"
  },
  "dowa-temple": {
    img: "./dowa-temple.webp",
    fallbackImg: "./kumbalwela-ridge.webp"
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
