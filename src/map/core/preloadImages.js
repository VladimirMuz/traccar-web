import { grey } from '@mui/material/colors';
import { createTheme } from '@mui/material';
import { loadImage, prepareIcon } from './mapUtil';

import directionSvg from '../../resources/images/direction.svg';
import backgroundSvg from '../../resources/images/background.svg';
import animalSvg from '../../resources/images/icon/animal.svg';
import bicycleSvg from '../../resources/images/icon/bicycle.svg';
import boatSvg from '../../resources/images/icon/boat.svg';
import busSvg from '../../resources/images/icon/bus.svg';
import carSvg from '../../resources/images/icon/car.svg';
import camperSvg from '../../resources/images/icon/camper.svg';
import craneSvg from '../../resources/images/icon/crane.svg';
import defaultSvg from '../../resources/images/icon/default.svg';
import startSvg from '../../resources/images/icon/start.svg';
import finishSvg from '../../resources/images/icon/finish.svg';
import helicopterSvg from '../../resources/images/icon/helicopter.svg';
import motorcycleSvg from '../../resources/images/icon/motorcycle.svg';
import personSvg from '../../resources/images/icon/person.svg';
import planeSvg from '../../resources/images/icon/plane.svg';
import scooterSvg from '../../resources/images/icon/scooter.svg';
import shipSvg from '../../resources/images/icon/ship.svg';
import tractorSvg from '../../resources/images/icon/tractor.svg';
import trailerSvg from '../../resources/images/icon/trailer.svg';
import trainSvg from '../../resources/images/icon/train.svg';
import tramSvg from '../../resources/images/icon/tram.svg';
import truckSvg from '../../resources/images/icon/truck.svg';
import vanSvg from '../../resources/images/icon/van.svg';
import carSuccessSvg from '../../resources/images/icon/variants/car-success.svg';
import carErrorSvg from '../../resources/images/icon/variants/car-error.svg';
import carNeutralSvg from '../../resources/images/icon/variants/car-neutral.svg';
import carInfoSvg from '../../resources/images/icon/variants/car-info.svg';
import vanSuccessSvg from '../../resources/images/icon/variants/van-success.svg';
import vanErrorSvg from '../../resources/images/icon/variants/van-error.svg';
import vanNeutralSvg from '../../resources/images/icon/variants/van-neutral.svg';
import vanInfoSvg from '../../resources/images/icon/variants/van-info.svg';
import camperSuccessSvg from '../../resources/images/icon/variants/camper-success.svg';
import camperErrorSvg from '../../resources/images/icon/variants/camper-error.svg';
import camperNeutralSvg from '../../resources/images/icon/variants/camper-neutral.svg';
import camperInfoSvg from '../../resources/images/icon/variants/camper-info.svg';
import personSuccessSvg from '../../resources/images/icon/variants/person-success.svg';
import personErrorSvg from '../../resources/images/icon/variants/person-error.svg';
import personNeutralSvg from '../../resources/images/icon/variants/person-neutral.svg';
import personInfoSvg from '../../resources/images/icon/variants/person-info.svg';







export const mapIcons = {
  animal: animalSvg,
  bicycle: bicycleSvg,
  boat: boatSvg,
  bus: busSvg,
  car: carSvg,
  camper: camperSvg,
  crane: craneSvg,
  default: defaultSvg,
  finish: finishSvg,
  helicopter: helicopterSvg,
  motorcycle: motorcycleSvg,
  person: personSvg,
  plane: planeSvg,
  scooter: scooterSvg,
  ship: shipSvg,
  start: startSvg,
  tractor: tractorSvg,
  trailer: trailerSvg,
  train: trainSvg,
  tram: tramSvg,
  truck: truckSvg,
  van: vanSvg,
};

export const mapIconKey = (category) => {
  switch (category) {
    case 'offroad':
    case 'pickup':
      return 'car';
    case 'trolleybus':
      return 'bus';
    default:
      return mapIcons.hasOwnProperty(category) ? category : 'default';
  }
};

export const mapImages = {};

const theme = createTheme({
  palette: {
    neutral: { main: grey[500] },   // серый — статус неизвестен
    success: { main: '#4CAF50' },   // зелёный — онлайн
    error: { main: '#F44336' },     // красный — офлайн
    


  },
});


const carVariants = {
  success: carSuccessSvg,
  error: carErrorSvg,
  neutral: carNeutralSvg,
  info: carInfoSvg,
};

const vanVariants = {
  success: vanSuccessSvg,
  error: vanErrorSvg,
  neutral: vanNeutralSvg,
  info: vanInfoSvg,
};

const camperVariants = {
  success: camperSuccessSvg,
  error: camperErrorSvg,
  neutral: camperNeutralSvg,
  info: camperInfoSvg,
};

const personVariants = {
  success: personSuccessSvg,
  error: personErrorSvg,
  neutral: personNeutralSvg,
  info: personInfoSvg,
};




export default async () => {
  const background = await loadImage(backgroundSvg);
  mapImages.background = await prepareIcon(background);
  mapImages.direction = await prepareIcon(await loadImage(directionSvg));
  await Promise.all(
    Object.keys(mapIcons).map(async (category) => {
      const results = [];
      ['info', 'success', 'error', 'neutral'].forEach((color) => {
        if (category === 'car') {
          results.push(
            loadImage(carVariants[color]).then((icon) => {
            mapImages[`car-${color}`] = prepareIcon(background, icon, null, false, 0.9);
            }),
          );
        } else if (category === 'van') {
          results.push(
            loadImage(vanVariants[color]).then((icon) => {
            mapImages[`van-${color}`] = prepareIcon(background, icon, null, false, 0.9);
            }),
          );
        } else if (category === 'camper') {
          results.push(
            loadImage(camperVariants[color]).then((icon) => {
            mapImages[`camper-${color}`] = prepareIcon(background, icon, null, false, 0.9);
            }),
          );
        } else if (category === 'person') {
          results.push(
            loadImage(personVariants[color]).then((icon) => {
            mapImages[`person-${color}`] = prepareIcon(background, icon, null, false, 0.9);
             }),
          );
        } else {
          results.push(
            loadImage(mapIcons[category]).then((icon) => {
              mapImages[`${category}-${color}`] = prepareIcon(
                background,
                icon,
                theme.palette[color].main,
              );
            }),
          );
        }
      });
      await Promise.all(results);
    }),
  );
};
