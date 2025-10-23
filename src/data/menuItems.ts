import { MenuItem } from '@/types/menu';

// Import drink images
import masalaChai from '@/assets/drinks/masala-chai.jpg';
import filterCoffee from '@/assets/drinks/filter-coffee.jpg';
import coldCoffee from '@/assets/drinks/cold-coffee.jpg';
import sweetLassi from '@/assets/drinks/sweet-lassi.jpg';
import mangoLassi from '@/assets/drinks/mango-lassi.jpg';
import buttermilk from '@/assets/drinks/buttermilk.jpg';
import nimbuPani from '@/assets/drinks/nimbu-pani.jpg';
import coconutWater from '@/assets/drinks/coconut-water.jpg';
import watermelonJuice from '@/assets/drinks/watermelon-juice.jpg';
import limeSoda from '@/assets/drinks/lime-soda.jpg';
import roseMilk from '@/assets/drinks/rose-milk.jpg';
import badamMilk from '@/assets/drinks/badam-milk.jpg';
import icedTea from '@/assets/drinks/iced-tea.jpg';
import oreoShake from '@/assets/drinks/oreo-shake.jpg';
import coldBrew from '@/assets/drinks/cold-brew.jpg';

// Import main course images
import vegBiryani from '@/assets/food/veg-biryani.jpg';
import chickenBiryani from '@/assets/food/chicken-biryani.jpg';
import paneerButterMasala from '@/assets/food/paneer-butter-masala.jpg';
import dalTadkaRice from '@/assets/main-course/dal-tadka-rice.jpg';
import chickenCurry from '@/assets/food/chicken-curry.jpg';
import fishCurry from '@/assets/main-course/fish-curry.jpg';
import vegThali from '@/assets/food/veg-thali.jpg';
import muttonRoganJosh from '@/assets/main-course/mutton-rogan-josh.jpg';
import butterNaan from '@/assets/main-course/butter-naan.jpg';
import kadaiPaneer from '@/assets/main-course/kadai-paneer.jpg';
import malaiKofta from '@/assets/main-course/malai-kofta.jpg';
import eggCurry from '@/assets/main-course/egg-curry.jpg';
import vegKolhapuri from '@/assets/main-course/veg-kolhapuri.jpg';
import jeeraRice from '@/assets/main-course/jeera-rice.jpg';
import rajmaChawal from '@/assets/main-course/rajma-chawal.jpg';

// Import street food images
import pavBhaji from '@/assets/food/pav-bhaji.jpg';
import vadaPav from '@/assets/street-food/vada-pav.jpg';
import samosa from '@/assets/street-food/samosa.jpg';
import choleBhature from '@/assets/food/chole-bhature.jpg';
import alooTikki from '@/assets/street-food/aloo-tikki.jpg';
import paniPuri from '@/assets/street-food/pani-puri.jpg';
import sevPuri from '@/assets/street-food/sev-puri.jpg';
import bhelPuri from '@/assets/street-food/bhel-puri.jpg';
import masalaDosa from '@/assets/food/masala-dosa.jpg';
import idliSambar from '@/assets/food/idli-sambar.jpg';
import pooriMasala from '@/assets/food/poori-masala.jpg';
import paneerRoll from '@/assets/street-food/paneer-roll.jpg';
import vegPuff from '@/assets/street-food/veg-puff.jpg';
import vegMomos from '@/assets/street-food/veg-momos.jpg';
import chickenKathiRoll from '@/assets/street-food/chicken-kathi-roll.jpg';

// Import healthy food images
import sproutSalad from '@/assets/healthy/sprout-salad.jpg';
import quinoaUpma from '@/assets/healthy/quinoa-upma.jpg';
import oatsChilla from '@/assets/healthy/oats-chilla.jpg';
import vegSandwich from '@/assets/healthy/veg-sandwich.jpg';
import fruitBowl from '@/assets/healthy/fruit-bowl.jpg';
import greenSmoothie from '@/assets/healthy/green-smoothie.jpg';
import vegSoup from '@/assets/healthy/veg-soup.jpg';
import grilledPaneerSalad from '@/assets/healthy/grilled-paneer-salad.jpg';
import proteinShake from '@/assets/healthy/protein-shake.jpg';
import milletDosa from '@/assets/healthy/millet-dosa.jpg';
import detoxWater from '@/assets/healthy/detox-water.jpg';
import wholeWheatPasta from '@/assets/healthy/whole-wheat-pasta.jpg';
import boiledEggBowl from '@/assets/healthy/boiled-egg-bowl.jpg';
import steamedMomos from '@/assets/healthy/steamed-momos.jpg';
import greekYogurt from '@/assets/healthy/greek-yogurt.jpg';

// Import breakfast images
import poha from '@/assets/breakfast/poha.jpg';
import upma from '@/assets/breakfast/upma.jpg';
import dhokla from '@/assets/breakfast/dhokla.jpg';
import idliVadaCombo from '@/assets/breakfast/idli-vada-combo.jpg';
import omeletteToast from '@/assets/breakfast/omelette-toast.jpg';
import alooParatha from '@/assets/breakfast/aloo-paratha.jpg';
import vegSandwichBreakfast from '@/assets/breakfast/veg-sandwich.jpg';
import pancakeHoney from '@/assets/breakfast/pancake-honey.jpg';
import breadButterJam from '@/assets/breakfast/bread-butter-jam.jpg';
import cornflakesMilk from '@/assets/breakfast/cornflakes-milk.jpg';
import vegCutlet from '@/assets/breakfast/veg-cutlet.jpg';
import miniUttapam from '@/assets/breakfast/mini-uttapam.jpg';
import eggSandwich from '@/assets/breakfast/egg-sandwich.jpg';
import chaiBunMaska from '@/assets/breakfast/chai-bun-maska.jpg';
import vegMaggi from '@/assets/breakfast/veg-maggi.jpg';

// Import mocktail images
import virginMojito from '@/assets/mocktails/virgin-mojito.jpg';
import blueLagoon from '@/assets/mocktails/blue-lagoon.jpg';
import pinaColada from '@/assets/mocktails/pina-colada.jpg';
import strawberryMojito from '@/assets/mocktails/strawberry-mojito.jpg';
import lemonIceCooler from '@/assets/mocktails/lemon-ice-cooler.jpg';
import aamPanna from '@/assets/mocktails/aam-panna.jpg';
import jaljeera from '@/assets/mocktails/jaljeera.jpg';
import litchiDelight from '@/assets/mocktails/litchi-delight.jpg';
import kiwiBlast from '@/assets/mocktails/kiwi-blast.jpg';
import mintCooler from '@/assets/mocktails/mint-cooler.jpg';
import guavaSpice from '@/assets/mocktails/guava-spice.jpg';
import orangeSunrise from '@/assets/mocktails/orange-sunrise.jpg';
import cucumberCooler from '@/assets/mocktails/cucumber-cooler.jpg';
import berryFizz from '@/assets/mocktails/berry-fizz.jpg';
import roseMojito from '@/assets/mocktails/rose-mojito.jpg';

// Import dessert images
import gulabJamun from '@/assets/desserts/gulab-jamun.jpg';
import rasgulla from '@/assets/desserts/rasgulla.jpg';
import jalebiRabri from '@/assets/desserts/jalebi-rabri.jpg';
import kajuKatli from '@/assets/desserts/kaju-katli.jpg';
import rasmalai from '@/assets/desserts/rasmalai.jpg';
import iceCreamSundae from '@/assets/desserts/ice-cream-sundae.jpg';
import brownieIceCream from '@/assets/desserts/brownie-ice-cream.jpg';
import falooda from '@/assets/desserts/falooda.jpg';
import gajarHalwa from '@/assets/desserts/gajar-halwa.jpg';
import kulfi from '@/assets/desserts/kulfi.jpg';
import basundi from '@/assets/desserts/basundi.jpg';
import motichoorLadoo from '@/assets/desserts/motichoor-ladoo.jpg';
import coconutBarfi from '@/assets/desserts/coconut-barfi.jpg';
import mangoIceCream from '@/assets/desserts/mango-ice-cream.jpg';
import chocolateMousse from '@/assets/desserts/chocolate-mousse.jpg';

// Import merchandise images
import coffeeMug from '@/assets/merchandise/coffee-mug.jpg';
import tShirt from '@/assets/merchandise/t-shirt.jpg';
import toteBag from '@/assets/merchandise/tote-bag.jpg';
import keychain from '@/assets/merchandise/keychain.jpg';
import cap from '@/assets/merchandise/cap.jpg';
import steelStraws from '@/assets/merchandise/steel-straws.jpg';
import waterBottle from '@/assets/merchandise/water-bottle.jpg';
import apron from '@/assets/merchandise/apron.jpg';
import popSocket from '@/assets/merchandise/pop-socket.jpg';
import notebook from '@/assets/merchandise/notebook.jpg';
import coasterSet from '@/assets/merchandise/coaster-set.jpg';
import ceramicPlate from '@/assets/merchandise/ceramic-plate.jpg';
import lunchBox from '@/assets/merchandise/lunch-box.jpg';
import badgePack from '@/assets/merchandise/badge-pack.jpg';
import stickerSet from '@/assets/merchandise/sticker-set.jpg';

// Import starter images
import vegManchurian from '@/assets/starters/veg-manchurian.jpg';
import chicken65 from '@/assets/starters/chicken-65.jpg';
import paneerTikka from '@/assets/starters/paneer-tikka.jpg';
import chilliChicken from '@/assets/starters/chilli-chicken.jpg';
import crispyCorn from '@/assets/starters/crispy-corn.jpg';
import gobi65 from '@/assets/starters/gobi-65.jpg';
import springRolls from '@/assets/starters/spring-rolls.jpg';
import tandooriMushroom from '@/assets/starters/tandoori-mushroom.jpg';
import fishTikka from '@/assets/starters/fish-tikka.jpg';
import muttonSeekhKebab from '@/assets/starters/mutton-seekh-kebab.jpg';
import alooTikkiChaat from '@/assets/starters/aloo-tikki-chaat.jpg';
import chickenWings from '@/assets/starters/chicken-wings.jpg';
import cheeseBalls from '@/assets/starters/cheese-balls.jpg';
import haraBharaKebab from '@/assets/starters/hara-bhara-kebab.jpg';

// Import soup & salad images
import tomatoSoup from '@/assets/soups-salads/tomato-soup.jpg';
import sweetCornSoup from '@/assets/soups-salads/sweet-corn-soup.jpg';
import hotSourSoup from '@/assets/soups-salads/hot-sour-soup.jpg';
import manchowSoup from '@/assets/soups-salads/manchow-soup.jpg';
import lemonCorianderSoup from '@/assets/soups-salads/lemon-coriander-soup.jpg';
import mushroomSoup from '@/assets/soups-salads/mushroom-soup.jpg';
import chickenClearSoup from '@/assets/soups-salads/chicken-clear-soup.jpg';
import vegSalad from '@/assets/soups-salads/veg-salad.jpg';
import caesarSalad from '@/assets/soups-salads/caesar-salad.jpg';
import greekSalad from '@/assets/soups-salads/greek-salad.jpg';
import cornSalad from '@/assets/soups-salads/corn-salad.jpg';
import fruitSalad from '@/assets/soups-salads/fruit-salad.jpg';
import paneerSalad from '@/assets/soups-salads/paneer-salad.jpg';
import chickenSalad from '@/assets/soups-salads/chicken-salad.jpg';
import sproutSaladSoups from '@/assets/soups-salads/sprout-salad.jpg';

// Import pasta & noodles images
import whiteSaucePasta from '@/assets/pasta-noodles/white-sauce-pasta.jpg';
import redSaucePasta from '@/assets/pasta-noodles/red-sauce-pasta.jpg';
import hakkaNoodles from '@/assets/pasta-noodles/hakka-noodles.jpg';
import schezwanNoodles from '@/assets/pasta-noodles/schezwan-noodles.jpg';
import chickenNoodles from '@/assets/pasta-noodles/chicken-noodles.jpg';
import vegFriedRice from '@/assets/pasta-noodles/veg-fried-rice.jpg';
import eggFriedRice from '@/assets/pasta-noodles/egg-fried-rice.jpg';
import chickenFriedRice from '@/assets/pasta-noodles/chicken-fried-rice.jpg';
import manchurianNoodles from '@/assets/pasta-noodles/manchurian-noodles.jpg';
import paneerPasta from '@/assets/pasta-noodles/paneer-pasta.jpg';
import aglioOlio from '@/assets/pasta-noodles/aglio-olio.jpg';
import chilliGarlicNoodles from '@/assets/pasta-noodles/chilli-garlic-noodles.jpg';
import mushroomPasta from '@/assets/pasta-noodles/mushroom-pasta.jpg';
import thaiNoodles from '@/assets/pasta-noodles/thai-noodles.jpg';
import tripleSchezwanRice from '@/assets/pasta-noodles/triple-schezwan-rice.jpg';

// Import sandwiches & burgers images
import vegBurger from '@/assets/sandwiches-burgers/veg-burger.jpg';
import paneerBurger from '@/assets/sandwiches-burgers/paneer-burger.jpg';
import chickenBurger from '@/assets/sandwiches-burgers/chicken-burger.jpg';
import clubSandwich from '@/assets/sandwiches-burgers/club-sandwich.jpg';
import grilledSandwich from '@/assets/sandwiches-burgers/grilled-sandwich.jpg';
import cheeseBurger from '@/assets/sandwiches-burgers/cheese-burger.jpg';
import eggBurger from '@/assets/sandwiches-burgers/egg-burger.jpg';
import cornCheeseSandwich from '@/assets/sandwiches-burgers/corn-cheese-sandwich.jpg';
import bbqChickenSandwich from '@/assets/sandwiches-burgers/bbq-chicken-sandwich.jpg';
import paneerTikkaSandwich from '@/assets/sandwiches-burgers/paneer-tikka-sandwich.jpg';
import vegSubmarine from '@/assets/sandwiches-burgers/veg-submarine.jpg';
import chickenSubmarine from '@/assets/sandwiches-burgers/chicken-submarine.jpg';
import vegWrap from '@/assets/sandwiches-burgers/veg-wrap.jpg';
import chickenWrap from '@/assets/sandwiches-burgers/chicken-wrap.jpg';
import cheeseGrilledToast from '@/assets/sandwiches-burgers/cheese-grilled-toast.jpg';

// Import pizza images
import margheritaPizza from '@/assets/pizzas/margherita-pizza.jpg';
import farmhousePizza from '@/assets/pizzas/farmhouse-pizza.jpg';
import paneerTikkaPizza from '@/assets/pizzas/paneer-tikka-pizza.jpg';
import pepperoniPizza from '@/assets/pizzas/pepperoni-pizza.jpg';
import veggieSupremePizza from '@/assets/pizzas/veggie-supreme-pizza.jpg';
import chickenBBQPizza from '@/assets/pizzas/chicken-bbq-pizza.jpg';
import mushroomPizza from '@/assets/pizzas/mushroom-pizza.jpg';
import cornCheesePizza from '@/assets/pizzas/corn-cheese-pizza.jpg';
import tandooriChickenPizza from '@/assets/pizzas/tandoori-chicken-pizza.jpg';
import doubleCheesePizza from '@/assets/pizzas/double-cheese-pizza.jpg';
import exoticVegPizza from '@/assets/pizzas/exotic-veg-pizza.jpg';
import hawaiianPizza from '@/assets/pizzas/hawaiian-pizza.jpg';
import mixVegPizza from '@/assets/pizzas/mix-veg-pizza.jpg';
import periPeriChickenPizza from '@/assets/pizzas/peri-peri-chicken-pizza.jpg';

// Import combo images
import northIndianVegCombo from '@/assets/combos/north-indian-veg-combo.jpg';
import southIndianCombo from '@/assets/combos/south-indian-combo.jpg';
import northIndianNonvegCombo from '@/assets/combos/north-indian-nonveg-combo.jpg';
import chineseCombo from '@/assets/combos/chinese-combo.jpg';
import biryaniCombo from '@/assets/combos/biryani-combo.jpg';
import thaliCombo from '@/assets/combos/thali-combo.jpg';
import sandwichCombo from '@/assets/combos/sandwich-combo.jpg';
import burgerCombo from '@/assets/combos/burger-combo.jpg';
import pizzaCombo from '@/assets/combos/pizza-combo.jpg';
import miniMealBox from '@/assets/combos/mini-meal-box.jpg';
import officeLunchCombo from '@/assets/combos/office-lunch-combo.jpg';
import kidsMealBox from '@/assets/combos/kids-meal-box.jpg';
import studentCombo from '@/assets/combos/student-combo.jpg';
import familyFeastCombo from '@/assets/combos/family-feast-combo.jpg';

// Import ice cream images
import vanillaScoop from '@/assets/ice-creams/vanilla-scoop.jpg';
import chocolateScoop from '@/assets/ice-creams/chocolate-scoop.jpg';
import butterscotchSundae from '@/assets/ice-creams/butterscotch-sundae.jpg';
import oreoBlizzard from '@/assets/ice-creams/oreo-blizzard.jpg';
import strawberryScoop from '@/assets/ice-creams/strawberry-scoop.jpg';
import dryFruitSundae from '@/assets/ice-creams/dry-fruit-sundae.jpg';
import cookieCreamCup from '@/assets/ice-creams/cookie-cream-cup.jpg';
import nuttyCaramelCup from '@/assets/ice-creams/nutty-caramel-cup.jpg';
import tuttiFruttiCup from '@/assets/ice-creams/tutti-frutti-cup.jpg';
import iceCreamSandwich from '@/assets/ice-creams/ice-cream-sandwich.jpg';

export const menuItems: MenuItem[] = [
  // Drinks - 15 items
  { id: 'd1', name: 'Masala Chai', description: 'Traditional Indian spiced tea', price: 30, image: masalaChai, category: 'drinks' },
  { id: 'd2', name: 'Filter Coffee', description: 'South Indian filter coffee', price: 40, image: filterCoffee, category: 'drinks' },
  { id: 'd3', name: 'Cold Coffee', description: 'Chilled coffee with ice', price: 70, image: coldCoffee, category: 'drinks' },
  { id: 'd4', name: 'Sweet Lassi', description: 'Creamy yogurt drink', price: 60, image: sweetLassi, category: 'drinks' },
  { id: 'd5', name: 'Mango Lassi', description: 'Mango flavored yogurt drink', price: 80, image: mangoLassi, category: 'drinks' },
  { id: 'd6', name: 'Buttermilk (Chaas)', description: 'Refreshing spiced buttermilk', price: 35, image: buttermilk, category: 'drinks' },
  { id: 'd7', name: 'Nimbu Pani', description: 'Fresh lemon water', price: 25, image: nimbuPani, category: 'drinks' },
  { id: 'd8', name: 'Rose Milk', description: 'Sweet rose flavored milk', price: 70, image: roseMilk, category: 'drinks' },
  { id: 'd9', name: 'Badam Milk', description: 'Almond flavored milk', price: 85, image: badamMilk, category: 'drinks' },
  { id: 'd10', name: 'Tender Coconut Water', description: 'Fresh coconut water', price: 50, image: coconutWater, category: 'drinks' },
  { id: 'd11', name: 'Oreo Shake', description: 'Creamy Oreo milkshake', price: 120, image: oreoShake, category: 'drinks' },
  { id: 'd12', name: 'Iced Tea (Lemon)', description: 'Chilled lemon tea', price: 75, image: icedTea, category: 'drinks' },
  { id: 'd13', name: 'Cold Brew Coffee', description: 'Premium cold brew', price: 110, image: coldBrew, category: 'drinks' },
  { id: 'd14', name: 'Watermelon Juice', description: 'Fresh watermelon juice', price: 90, image: watermelonJuice, category: 'drinks' },
  { id: 'd15', name: 'Fresh Lime Soda', description: 'Sparkling lime refresher', price: 60, image: limeSoda, category: 'drinks' },

  // Main Course - 15 items
  { id: 'mc1', name: 'Veg Biryani', description: 'Aromatic vegetable rice', price: 160, image: vegBiryani, category: 'main-course' },
  { id: 'mc2', name: 'Chicken Biryani', description: 'Flavorful chicken rice dish', price: 220, image: chickenBiryani, category: 'main-course' },
  { id: 'mc3', name: 'Paneer Butter Masala', description: 'Cottage cheese in rich tomato gravy', price: 180, image: paneerButterMasala, category: 'main-course' },
  { id: 'mc4', name: 'Dal Tadka with Rice', description: 'Tempered lentils with steamed rice', price: 150, image: dalTadkaRice, category: 'main-course' },
  { id: 'mc5', name: 'Chicken Curry', description: 'Spiced chicken curry', price: 210, image: chickenCurry, category: 'main-course' },
  { id: 'mc6', name: 'Fish Curry', description: 'Coastal style fish curry', price: 250, image: fishCurry, category: 'main-course' },
  { id: 'mc7', name: 'Veg Thali', description: 'Complete vegetarian meal platter', price: 180, image: vegThali, category: 'main-course' },
  { id: 'mc8', name: 'Mutton Rogan Josh', description: 'Rich mutton curry', price: 280, image: muttonRoganJosh, category: 'main-course' },
  { id: 'mc9', name: 'Butter Naan', description: 'Soft butter naan bread', price: 40, image: butterNaan, category: 'main-course' },
  { id: 'mc10', name: 'Malai Kofta', description: 'Cottage cheese dumplings in creamy gravy', price: 210, image: malaiKofta, category: 'main-course' },
  { id: 'mc11', name: 'Kadai Paneer', description: 'Cottage cheese in spicy gravy', price: 190, image: kadaiPaneer, category: 'main-course' },
  { id: 'mc12', name: 'Egg Curry', description: 'Boiled eggs in spiced gravy', price: 170, image: eggCurry, category: 'main-course' },
  { id: 'mc13', name: 'Jeera Rice', description: 'Cumin flavored rice', price: 120, image: jeeraRice, category: 'main-course' },
  { id: 'mc14', name: 'Rajma Chawal', description: 'Kidney beans with rice', price: 150, image: rajmaChawal, category: 'main-course' },
  { id: 'mc15', name: 'Veg Kolhapuri', description: 'Spicy mixed vegetable curry', price: 160, image: vegKolhapuri, category: 'main-course' },

  // Street Food - 15 items
  { id: 'sf1', name: 'Pav Bhaji', description: 'Spiced vegetable mash with bread', price: 100, image: pavBhaji, category: 'street-food' },
  { id: 'sf2', name: 'Vada Pav', description: 'Spiced potato fritter in bun', price: 40, image: vadaPav, category: 'street-food' },
  { id: 'sf3', name: 'Pani Puri', description: 'Crispy shells with tangy water', price: 40, image: paniPuri, category: 'street-food' },
  { id: 'sf4', name: 'Samosa', description: 'Crispy pastry with potato filling', price: 30, image: samosa, category: 'street-food' },
  { id: 'sf5', name: 'Bhel Puri', description: 'Puffed rice snack mix', price: 45, image: bhelPuri, category: 'street-food' },
  { id: 'sf6', name: 'Sev Puri', description: 'Crispy crackers with toppings', price: 50, image: sevPuri, category: 'street-food' },
  { id: 'sf7', name: 'Chole Bhature', description: 'Chickpea curry with fried bread', price: 120, image: choleBhature, category: 'street-food' },
  { id: 'sf8', name: 'Aloo Tikki', description: 'Crispy potato patties', price: 50, image: alooTikki, category: 'street-food' },
  { id: 'sf9', name: 'Masala Dosa', description: 'Crispy crepe with potato filling', price: 90, image: masalaDosa, category: 'street-food' },
  { id: 'sf10', name: 'Idli with Sambar', description: 'Steamed rice cakes with lentil curry', price: 60, image: idliSambar, category: 'street-food' },
  { id: 'sf11', name: 'Paneer Roll', description: 'Cottage cheese wrap', price: 120, image: paneerRoll, category: 'street-food' },
  { id: 'sf12', name: 'Poori Masala', description: 'Fried bread with potato curry', price: 80, image: pooriMasala, category: 'street-food' },
  { id: 'sf13', name: 'Veg Puff', description: 'Flaky pastry with vegetable filling', price: 35, image: vegPuff, category: 'street-food' },
  { id: 'sf14', name: 'Chicken Kathi Roll', description: 'Chicken wrap in paratha', price: 140, image: chickenKathiRoll, category: 'street-food' },
  { id: 'sf15', name: 'Momos (Veg)', description: 'Steamed dumplings', price: 90, image: vegMomos, category: 'street-food' },

  // Desserts - 15 items
  { id: 'ds1', name: 'Gulab Jamun', description: 'Sweet fried dough balls in syrup', price: 70, image: gulabJamun, category: 'desserts' },
  { id: 'ds2', name: 'Rasgulla', description: 'Soft spongy balls in sugar syrup', price: 80, image: rasgulla, category: 'desserts' },
  { id: 'ds3', name: 'Jalebi with Rabri', description: 'Sweet pretzel with condensed milk', price: 100, image: jalebiRabri, category: 'desserts' },
  { id: 'ds4', name: 'Kaju Katli', description: 'Cashew nut fudge', price: 120, image: kajuKatli, category: 'desserts' },
  { id: 'ds5', name: 'Gajar ka Halwa', description: 'Carrot pudding', price: 90, image: gajarHalwa, category: 'desserts' },
  { id: 'ds6', name: 'Falooda', description: 'Sweet vermicelli dessert', price: 130, image: falooda, category: 'desserts' },
  { id: 'ds7', name: 'Ice Cream Sundae', description: 'Ice cream with toppings', price: 150, image: iceCreamSundae, category: 'desserts' },
  { id: 'ds8', name: 'Kulfi (Malai)', description: 'Traditional Indian ice cream', price: 80, image: kulfi, category: 'desserts' },
  { id: 'ds9', name: 'Rasmalai', description: 'Cheese balls in sweetened milk', price: 110, image: rasmalai, category: 'desserts' },
  { id: 'ds10', name: 'Basundi', description: 'Sweetened condensed milk dessert', price: 100, image: basundi, category: 'desserts' },
  { id: 'ds11', name: 'Motichoor Ladoo', description: 'Sweet gram flour balls', price: 70, image: motichoorLadoo, category: 'desserts' },
  { id: 'ds12', name: 'Coconut Barfi', description: 'Coconut fudge', price: 90, image: coconutBarfi, category: 'desserts' },
  { id: 'ds13', name: 'Brownie with Ice Cream', description: 'Chocolate brownie with vanilla ice cream', price: 160, image: brownieIceCream, category: 'desserts' },
  { id: 'ds14', name: 'Mango Ice Cream', description: 'Mango flavored ice cream', price: 120, image: mangoIceCream, category: 'desserts' },
  { id: 'ds15', name: 'Chocolate Mousse', description: 'Rich chocolate dessert', price: 150, image: chocolateMousse, category: 'desserts' },

  // Healthy & Diet Specials - 15 items
  { id: 'h1', name: 'Sprout Salad', description: 'Mixed sprouts with veggies', price: 90, image: sproutSalad, category: 'healthy' },
  { id: 'h2', name: 'Quinoa Upma', description: 'Healthy quinoa breakfast', price: 120, image: quinoaUpma, category: 'healthy' },
  { id: 'h3', name: 'Oats Chilla', description: 'Savory oats pancake', price: 100, image: oatsChilla, category: 'healthy' },
  { id: 'h4', name: 'Fruit Bowl', description: 'Seasonal fresh fruits', price: 110, image: fruitBowl, category: 'healthy' },
  { id: 'h5', name: 'Green Smoothie', description: 'Healthy green drink', price: 130, image: greenSmoothie, category: 'healthy' },
  { id: 'h6', name: 'Vegetable Soup', description: 'Light vegetable broth', price: 90, image: vegSoup, category: 'healthy' },
  { id: 'h7', name: 'Protein Shake', description: 'High protein drink', price: 140, image: proteinShake, category: 'healthy' },
  { id: 'h8', name: 'Grilled Paneer Salad', description: 'Grilled cottage cheese with greens', price: 150, image: grilledPaneerSalad, category: 'healthy' },
  { id: 'h9', name: 'Millet Dosa', description: 'Healthy millet crepe', price: 120, image: milletDosa, category: 'healthy' },
  { id: 'h10', name: 'Detox Water (Cucumber Mint)', description: 'Refreshing detox drink', price: 60, image: detoxWater, category: 'healthy' },
  { id: 'h11', name: 'Whole Wheat Pasta', description: 'Pasta made with whole wheat', price: 160, image: wholeWheatPasta, category: 'healthy' },
  { id: 'h12', name: 'Boiled Egg Bowl', description: 'Protein rich boiled eggs', price: 70, image: boiledEggBowl, category: 'healthy' },
  { id: 'h13', name: 'Steamed Momos', description: 'Healthy steamed dumplings', price: 100, image: steamedMomos, category: 'healthy' },
  { id: 'h14', name: 'Greek Yogurt Cup', description: 'Creamy Greek yogurt', price: 90, image: greekYogurt, category: 'healthy' },
  { id: 'h15', name: 'Veg Sandwich (Brown Bread)', description: 'Whole wheat veg sandwich', price: 80, image: vegSandwich, category: 'healthy' },

  // Breakfast & Quick Bites - 15 items
  { id: 'b1', name: 'Poha', description: 'Flattened rice with spices', price: 60, image: poha, category: 'breakfast' },
  { id: 'b2', name: 'Upma', description: 'Semolina porridge', price: 65, image: upma, category: 'breakfast' },
  { id: 'b3', name: 'Dhokla', description: 'Steamed gram flour cake', price: 50, image: dhokla, category: 'breakfast' },
  { id: 'b4', name: 'Idli Vada Combo', description: 'Steamed rice cakes with fried lentil donuts', price: 80, image: idliVadaCombo, category: 'breakfast' },
  { id: 'b5', name: 'Omelette Toast', description: 'Egg omelette with toast', price: 90, image: omeletteToast, category: 'breakfast' },
  { id: 'b6', name: 'Paratha (Aloo)', description: 'Potato stuffed flatbread', price: 70, image: alooParatha, category: 'breakfast' },
  { id: 'b7', name: 'Sandwich (Veg)', description: 'Vegetable sandwich', price: 80, image: vegSandwichBreakfast, category: 'breakfast' },
  { id: 'b8', name: 'Pancake with Honey', description: 'Sweet pancakes with honey', price: 100, image: pancakeHoney, category: 'breakfast' },
  { id: 'b9', name: 'Cornflakes with Milk', description: 'Breakfast cereal with milk', price: 70, image: cornflakesMilk, category: 'breakfast' },
  { id: 'b10', name: 'Veg Cutlet', description: 'Fried vegetable patties', price: 60, image: vegCutlet, category: 'breakfast' },
  { id: 'b11', name: 'Mini Uttapam', description: 'Small savory rice pancakes', price: 80, image: miniUttapam, category: 'breakfast' },
  { id: 'b12', name: 'Egg Sandwich', description: 'Egg salad sandwich', price: 90, image: eggSandwich, category: 'breakfast' },
  { id: 'b13', name: 'Chai with Bun Maska', description: 'Tea with buttered bun', price: 55, image: chaiBunMaska, category: 'breakfast' },
  { id: 'b14', name: 'Veg Maggie', description: 'Instant noodles with vegetables', price: 90, image: vegMaggi, category: 'breakfast' },
  { id: 'b15', name: 'Bread Butter Jam', description: 'Simple bread with butter and jam', price: 40, image: breadButterJam, category: 'breakfast' },

  // Mocktails & Specials - 15 items
  { id: 'm1', name: 'Virgin Mojito', description: 'Refreshing mint and lime drink', price: 130, image: virginMojito, category: 'mocktails' },
  { id: 'm2', name: 'Blue Lagoon', description: 'Blue curacao mocktail', price: 150, image: blueLagoon, category: 'mocktails' },
  { id: 'm3', name: 'Pina Colada', description: 'Pineapple and coconut mocktail', price: 160, image: pinaColada, category: 'mocktails' },
  { id: 'm4', name: 'Strawberry Mojito', description: 'Strawberry flavored mojito', price: 150, image: strawberryMojito, category: 'mocktails' },
  { id: 'm5', name: 'Lemon Ice Cooler', description: 'Chilled lemon drink', price: 120, image: lemonIceCooler, category: 'mocktails' },
  { id: 'm6', name: 'Aam Panna', description: 'Raw mango drink', price: 80, image: aamPanna, category: 'mocktails' },
  { id: 'm7', name: 'Jaljeera', description: 'Spiced cumin drink', price: 70, image: jaljeera, category: 'mocktails' },
  { id: 'm8', name: 'Litchi Delight', description: 'Sweet litchi mocktail', price: 140, image: litchiDelight, category: 'mocktails' },
  { id: 'm9', name: 'Kiwi Blast', description: 'Kiwi flavored mocktail', price: 160, image: kiwiBlast, category: 'mocktails' },
  { id: 'm10', name: 'Mint Cooler', description: 'Mint flavored cooler', price: 120, image: mintCooler, category: 'mocktails' },
  { id: 'm11', name: 'Guava Spice', description: 'Spiced guava drink', price: 130, image: guavaSpice, category: 'mocktails' },
  { id: 'm12', name: 'Orange Sunrise', description: 'Orange flavored mocktail', price: 140, image: orangeSunrise, category: 'mocktails' },
  { id: 'm13', name: 'Cucumber Cooler', description: 'Refreshing cucumber drink', price: 110, image: cucumberCooler, category: 'mocktails' },
  { id: 'm14', name: 'Berry Fizz', description: 'Mixed berry sparkling drink', price: 150, image: berryFizz, category: 'mocktails' },
  { id: 'm15', name: 'Rose Mojito', description: 'Rose flavored mojito', price: 130, image: roseMojito, category: 'mocktails' },

  // Merchandise - 15 items
  { id: 'mr1', name: 'Coffee Mug (Logo Print)', description: 'Ceramic coffee mug with logo', price: 250, image: coffeeMug, category: 'merchandise' },
  { id: 'mr2', name: 'T-Shirt (Enjoy the Day!)', description: 'Cotton t-shirt with print', price: 499, image: tShirt, category: 'merchandise' },
  { id: 'mr3', name: 'Canvas Tote Bag', description: 'Reusable canvas bag', price: 299, image: toteBag, category: 'merchandise' },
  { id: 'mr4', name: 'Keychain', description: 'Logo keychain', price: 99, image: keychain, category: 'merchandise' },
  { id: 'mr5', name: 'Cap with Logo', description: 'Baseball cap with logo', price: 199, image: cap, category: 'merchandise' },
  { id: 'mr6', name: 'Water Bottle (Insulated)', description: 'Insulated stainless steel bottle', price: 499, image: waterBottle, category: 'merchandise' },
  { id: 'mr7', name: 'Apron (Chef Edition)', description: 'Chef style apron', price: 399, image: apron, category: 'merchandise' },
  { id: 'mr8', name: 'Notebook (Recipe Edition)', description: 'Recipe notebook', price: 199, image: notebook, category: 'merchandise' },
  { id: 'mr9', name: 'Coaster Set', description: 'Set of 4 coasters', price: 179, image: coasterSet, category: 'merchandise' },
  { id: 'mr10', name: 'Eco Lunch Box', description: 'Reusable lunch box', price: 599, image: lunchBox, category: 'merchandise' },
  { id: 'mr11', name: 'Ceramic Plate', description: 'Decorative ceramic plate', price: 349, image: ceramicPlate, category: 'merchandise' },
  { id: 'mr12', name: 'Reusable Straw Set', description: 'Set of steel straws', price: 149, image: steelStraws, category: 'merchandise' },
  { id: 'mr13', name: 'Phone Pop Socket', description: 'Phone grip with logo', price: 129, image: popSocket, category: 'merchandise' },
  { id: 'mr14', name: 'Sticker Set', description: 'Set of logo stickers', price: 99, image: stickerSet, category: 'merchandise' },
  { id: 'mr15', name: 'Badge Pack', description: 'Set of logo badges', price: 149, image: badgePack, category: 'merchandise' },

  // Starters - 15 items
  { id: 'st1', name: 'Veg Manchurian Dry', description: 'Spicy fried vegetable balls', price: 160, image: vegManchurian, category: 'starters' },
  { id: 'st2', name: 'Chicken 65', description: 'Spicy fried chicken', price: 180, image: chicken65, category: 'starters' },
  { id: 'st3', name: 'Paneer Tikka', description: 'Grilled cottage cheese cubes', price: 190, image: paneerTikka, category: 'starters' },
  { id: 'st4', name: 'Chilli Chicken', description: 'Spicy chicken with peppers', price: 210, image: chilliChicken, category: 'starters' },
  { id: 'st5', name: 'Crispy Corn', description: 'Fried corn kernels', price: 150, image: crispyCorn, category: 'starters' },
  { id: 'st6', name: 'Gobi 65', description: 'Spicy fried cauliflower', price: 140, image: gobi65, category: 'starters' },
  { id: 'st7', name: 'Spring Rolls', description: 'Vegetable rolls', price: 120, image: springRolls, category: 'starters' },
  { id: 'st8', name: 'Tandoori Mushroom', description: 'Grilled spiced mushrooms', price: 170, image: tandooriMushroom, category: 'starters' },
  { id: 'st9', name: 'Fish Tikka', description: 'Grilled spiced fish cubes', price: 250, image: fishTikka, category: 'starters' },
  { id: 'st10', name: 'Veg Cutlet', description: 'Fried vegetable patties', price: 100, image: vegCutlet, category: 'starters' },
  { id: 'st11', name: 'Mutton Seekh Kebab', description: 'Minced mutton skewers', price: 280, image: muttonSeekhKebab, category: 'starters' },
  { id: 'st12', name: 'Aloo Tikki Chaat', description: 'Spiced potato patties with chutney', price: 110, image: alooTikkiChaat, category: 'starters' },
  { id: 'st13', name: 'Chicken Wings', description: 'Spicy fried chicken wings', price: 200, image: chickenWings, category: 'starters' },
  { id: 'st14', name: 'Cheese Balls', description: 'Fried cheese balls', price: 160, image: cheeseBalls, category: 'starters' },
  { id: 'st15', name: 'Hara Bhara Kebab', description: 'Spinach and peas patties', price: 150, image: haraBharaKebab, category: 'starters' },

  // Soups & Salads - 15 items
  { id: 'ss1', name: 'Tomato Soup', description: 'Classic tomato soup', price: 90, image: tomatoSoup, category: 'soups-salads' },
  { id: 'ss2', name: 'Sweet Corn Soup', description: 'Sweet corn vegetable soup', price: 100, image: sweetCornSoup, category: 'soups-salads' },
  { id: 'ss3', name: 'Hot & Sour Soup', description: 'Spicy and tangy soup', price: 110, image: hotSourSoup, category: 'soups-salads' },
  { id: 'ss4', name: 'Manchow Soup', description: 'Spicy vegetable soup', price: 120, image: manchowSoup, category: 'soups-salads' },
  { id: 'ss5', name: 'Lemon Coriander Soup', description: 'Tangy lemon and coriander soup', price: 100, image: lemonCorianderSoup, category: 'soups-salads' },
  { id: 'ss6', name: 'Mushroom Soup', description: 'Creamy mushroom soup', price: 130, image: mushroomSoup, category: 'soups-salads' },
  { id: 'ss7', name: 'Chicken Clear Soup', description: 'Light chicken broth', price: 140, image: chickenClearSoup, category: 'soups-salads' },
  { id: 'ss8', name: 'Veg Salad', description: 'Fresh mixed vegetable salad', price: 90, image: vegSalad, category: 'soups-salads' },
  { id: 'ss9', name: 'Caesar Salad', description: 'Classic Caesar salad', price: 150, image: caesarSalad, category: 'soups-salads' },
  { id: 'ss10', name: 'Greek Salad', description: 'Salad with feta and olives', price: 160, image: greekSalad, category: 'soups-salads' },
  { id: 'ss11', name: 'Corn Salad', description: 'Sweet corn salad', price: 120, image: cornSalad, category: 'soups-salads' },
  { id: 'ss12', name: 'Fruit Salad', description: 'Mixed fresh fruits', price: 130, image: fruitSalad, category: 'soups-salads' },
  { id: 'ss13', name: 'Paneer Salad', description: 'Grilled paneer with greens', price: 140, image: paneerSalad, category: 'soups-salads' },
  { id: 'ss14', name: 'Chicken Salad', description: 'Grilled chicken with salad', price: 180, image: chickenSalad, category: 'soups-salads' },
  { id: 'ss15', name: 'Sprout Salad', description: 'Mixed sprouts with veggies', price: 100, image: sproutSaladSoups, category: 'soups-salads' },

  // Pasta & Noodles - 15 items
  { id: 'pn1', name: 'White Sauce Pasta', description: 'Creamy white sauce pasta', price: 180, image: whiteSaucePasta, category: 'pasta-noodles' },
  { id: 'pn2', name: 'Red Sauce Pasta', description: 'Tomato based pasta', price: 170, image: redSaucePasta, category: 'pasta-noodles' },
  { id: 'pn3', name: 'Hakka Noodles (Veg)', description: 'Stir-fried vegetable noodles', price: 150, image: hakkaNoodles, category: 'pasta-noodles' },
  { id: 'pn4', name: 'Chicken Noodles', description: 'Stir-fried chicken noodles', price: 180, image: chickenNoodles, category: 'pasta-noodles' },
  { id: 'pn5', name: 'Schezwan Noodles', description: 'Spicy Indo-Chinese noodles', price: 170, image: schezwanNoodles, category: 'pasta-noodles' },
  { id: 'pn6', name: 'Veg Fried Rice', description: 'Stir-fried vegetable rice', price: 140, image: vegFriedRice, category: 'pasta-noodles' },
  { id: 'pn7', name: 'Egg Fried Rice', description: 'Fried rice with egg', price: 160, image: eggFriedRice, category: 'pasta-noodles' },
  { id: 'pn8', name: 'Chicken Fried Rice', description: 'Fried rice with chicken', price: 180, image: chickenFriedRice, category: 'pasta-noodles' },
  { id: 'pn9', name: 'Manchurian Noodles', description: 'Noodles with Manchurian sauce', price: 160, image: manchurianNoodles, category: 'pasta-noodles' },
  { id: 'pn10', name: 'Paneer Pasta', description: 'Pasta with paneer cubes', price: 190, image: paneerPasta, category: 'pasta-noodles' },
  { id: 'pn11', name: 'Spaghetti Aglio e Olio', description: 'Spaghetti with garlic and oil', price: 200, image: aglioOlio, category: 'pasta-noodles' },
  { id: 'pn12', name: 'Chilli Garlic Noodles', description: 'Spicy garlic noodles', price: 160, image: chilliGarlicNoodles, category: 'pasta-noodles' },
  { id: 'pn13', name: 'Mushroom Pasta', description: 'Pasta with mushrooms', price: 190, image: mushroomPasta, category: 'pasta-noodles' },
  { id: 'pn14', name: 'Thai Noodles', description: 'Spicy Thai style noodles', price: 220, image: thaiNoodles, category: 'pasta-noodles' },
  { id: 'pn15', name: 'Triple Schezwan Rice', description: 'Spicy Schezwan fried rice', price: 210, image: tripleSchezwanRice, category: 'pasta-noodles' },

  // Sandwiches & Burgers - 15 items
  { id: 'sb1', name: 'Veg Burger', description: 'Vegetable patty burger', price: 100, image: vegBurger, category: 'sandwiches-burgers' },
  { id: 'sb2', name: 'Paneer Burger', description: 'Paneer patty burger', price: 130, image: paneerBurger, category: 'sandwiches-burgers' },
  { id: 'sb3', name: 'Chicken Burger', description: 'Chicken patty burger', price: 160, image: chickenBurger, category: 'sandwiches-burgers' },
  { id: 'sb4', name: 'Cheese Burger', description: 'Burger with cheese slice', price: 150, image: cheeseBurger, category: 'sandwiches-burgers' },
  { id: 'sb5', name: 'Egg Burger', description: 'Burger with egg patty', price: 140, image: eggBurger, category: 'sandwiches-burgers' },
  { id: 'sb6', name: 'Club Sandwich', description: 'Triple layered sandwich', price: 160, image: clubSandwich, category: 'sandwiches-burgers' },
  { id: 'sb7', name: 'Grilled Sandwich', description: 'Toasted vegetable sandwich', price: 120, image: grilledSandwich, category: 'sandwiches-burgers' },
  { id: 'sb8', name: 'Corn Cheese Sandwich', description: 'Sandwich with corn and cheese', price: 130, image: cornCheeseSandwich, category: 'sandwiches-burgers' },
  { id: 'sb9', name: 'BBQ Chicken Sandwich', description: 'Chicken sandwich with BBQ sauce', price: 170, image: bbqChickenSandwich, category: 'sandwiches-burgers' },
  { id: 'sb10', name: 'Paneer Tikka Sandwich', description: 'Sandwich with paneer tikka', price: 150, image: paneerTikkaSandwich, category: 'sandwiches-burgers' },
  { id: 'sb11', name: 'Veg Submarine', description: 'Long veg sandwich', price: 140, image: vegSubmarine, category: 'sandwiches-burgers' },
  { id: 'sb12', name: 'Chicken Submarine', description: 'Long chicken sandwich', price: 180, image: chickenSubmarine, category: 'sandwiches-burgers' },
  { id: 'sb13', name: 'Veg Wrap', description: 'Wrapped vegetable sandwich', price: 110, image: vegWrap, category: 'sandwiches-burgers' },
  { id: 'sb14', name: 'Chicken Wrap', description: 'Wrapped chicken sandwich', price: 140, image: chickenWrap, category: 'sandwiches-burgers' },
  { id: 'sb15', name: 'Cheese Grilled Toast', description: 'Grilled cheese sandwich', price: 90, image: cheeseGrilledToast, category: 'sandwiches-burgers' },

  // Pizzas - 15 items
  { id: 'pz1', name: 'Margherita Pizza', description: 'Classic cheese pizza', price: 180, image: margheritaPizza, category: 'pizzas' },
  { id: 'pz2', name: 'Farmhouse Pizza', description: 'Veggies and cheese', price: 220, image: farmhousePizza, category: 'pizzas' },
  { id: 'pz3', name: 'Paneer Tikka Pizza', description: 'Paneer tikka topping', price: 230, image: paneerTikkaPizza, category: 'pizzas' },
  { id: 'pz4', name: 'Veggie Supreme', description: 'Loaded vegetable pizza', price: 240, image: veggieSupremePizza, category: 'pizzas' },
  { id: 'pz5', name: 'Chicken BBQ Pizza', description: 'Chicken with BBQ sauce', price: 260, image: chickenBBQPizza, category: 'pizzas' },
  { id: 'pz6', name: 'Pepperoni Pizza', description: 'Pepperoni and cheese', price: 280, image: pepperoniPizza, category: 'pizzas' },
  { id: 'pz7', name: 'Mushroom Pizza', description: 'Mushroom topping', price: 200, image: mushroomPizza, category: 'pizzas' },
  { id: 'pz8', name: 'Corn & Cheese Pizza', description: 'Corn and cheese topping', price: 210, image: cornCheesePizza, category: 'pizzas' },
  { id: 'pz9', name: 'Tandoori Chicken Pizza', description: 'Tandoori chicken topping', price: 270, image: tandooriChickenPizza, category: 'pizzas' },
  { id: 'pz10', name: 'Double Cheese Pizza', description: 'Extra cheese', price: 220, image: doubleCheesePizza, category: 'pizzas' },
  { id: 'pz11', name: 'Exotic Veg Pizza', description: 'Mixed exotic vegetables', price: 230, image: exoticVegPizza, category: 'pizzas' },
  { id: 'pz12', name: 'Hawaiian Pizza', description: 'Pineapple and ham', price: 250, image: hawaiianPizza, category: 'pizzas' },
  { id: 'pz13', name: 'Spicy Paneer Pizza', description: 'Spicy paneer topping', price: 240, image: paneerTikkaPizza, category: 'pizzas' },
  { id: 'pz14', name: 'Mix Veg Pizza', description: 'Mixed vegetable topping', price: 210, image: mixVegPizza, category: 'pizzas' },
  { id: 'pz15', name: 'Peri Peri Chicken Pizza', description: 'Spicy peri peri chicken', price: 270, image: periPeriChickenPizza, category: 'pizzas' },

  // Combos & Meal Boxes - 15 items
  { id: 'cb1', name: 'North Indian Veg Combo', description: 'Veg thali with sides', price: 180, image: northIndianVegCombo, category: 'combos' },
  { id: 'cb2', name: 'North Indian Non-Veg Combo', description: 'Non-veg thali with sides', price: 230, image: northIndianNonvegCombo, category: 'combos' },
  { id: 'cb3', name: 'South Indian Combo', description: 'Idli, dosa and chutneys', price: 160, image: southIndianCombo, category: 'combos' },
  { id: 'cb4', name: 'Chinese Combo', description: 'Noodles and Manchurian', price: 200, image: chineseCombo, category: 'combos' },
  { id: 'cb5', name: 'Biryani Combo', description: 'Biryani with raita and salad', price: 220, image: biryaniCombo, category: 'combos' },
  { id: 'cb6', name: 'Thali Combo', description: 'Complete meal platter', price: 190, image: thaliCombo, category: 'combos' },
  { id: 'cb7', name: 'Sandwich Combo', description: 'Sandwich with fries and drink', price: 150, image: sandwichCombo, category: 'combos' },
  { id: 'cb8', name: 'Burger Combo', description: 'Burger with fries and drink', price: 180, image: burgerCombo, category: 'combos' },
  { id: 'cb9', name: 'Pizza Combo', description: 'Pizza with drink', price: 250, image: pizzaCombo, category: 'combos' },
  { id: 'cb10', name: 'Mini Meal Box', description: 'Small meal box', price: 130, image: miniMealBox, category: 'combos' },
  { id: 'cb11', name: 'Healthy Bowl Combo', description: 'Healthy salad and drink', price: 200, image: sproutSalad, category: 'combos' },
  { id: 'cb12', name: 'Office Lunch Combo', description: 'Quick office meal', price: 170, image: officeLunchCombo, category: 'combos' },
  { id: 'cb13', name: 'Kids Meal Box', description: 'Meal box for kids', price: 150, image: kidsMealBox, category: 'combos' },
  { id: 'cb14', name: 'Student Combo', description: 'Affordable student meal', price: 160, image: studentCombo, category: 'combos' },
  { id: 'cb15', name: 'Family Feast Combo', description: 'Large meal for family', price: 499, image: familyFeastCombo, category: 'combos' },

  // Ice Creams & Cool Treats - 15 items
  { id: 'ic1', name: 'Vanilla Scoop', description: 'Classic vanilla ice cream', price: 60, image: vanillaScoop, category: 'ice-creams' },
  { id: 'ic2', name: 'Chocolate Scoop', description: 'Rich chocolate ice cream', price: 70, image: chocolateScoop, category: 'ice-creams' },
  { id: 'ic3', name: 'Strawberry Scoop', description: 'Fresh strawberry ice cream', price: 70, image: strawberryScoop, category: 'ice-creams' },
  { id: 'ic4', name: 'Butterscotch Sundae', description: 'Butterscotch ice cream sundae', price: 120, image: butterscotchSundae, category: 'ice-creams' },
  { id: 'ic5', name: 'Choco Lava Sundae', description: 'Chocolate lava cake with ice cream', price: 140, image: brownieIceCream, category: 'ice-creams' },
  { id: 'ic6', name: 'Mango Delight', description: 'Mango flavored ice cream', price: 130, image: mangoIceCream, category: 'ice-creams' },
  { id: 'ic7', name: 'Oreo Blizzard', description: 'Oreo cookie ice cream', price: 150, image: oreoBlizzard, category: 'ice-creams' },
  { id: 'ic8', name: 'Dry Fruit Sundae', description: 'Sundae with dry fruits', price: 160, image: dryFruitSundae, category: 'ice-creams' },
  { id: 'ic9', name: 'Brownie Fudge', description: 'Chocolate brownie fudge', price: 180, image: brownieIceCream, category: 'ice-creams' },
  { id: 'ic10', name: 'Cookie Cream Cup', description: 'Cookies and cream ice cream', price: 140, image: cookieCreamCup, category: 'ice-creams' },
  { id: 'ic11', name: 'Nutty Caramel Cup', description: 'Caramel ice cream with nuts', price: 150, image: nuttyCaramelCup, category: 'ice-creams' },
  { id: 'ic12', name: 'Tutti Frutti Cup', description: 'Mixed fruit ice cream', price: 120, image: tuttiFruttiCup, category: 'ice-creams' },
  { id: 'ic13', name: 'Kulfi (Pista)', description: 'Pistachio flavored kulfi', price: 90, image: kulfi, category: 'ice-creams' },
  { id: 'ic14', name: 'Falooda Royale', description: 'Rich falooda dessert', price: 180, image: falooda, category: 'ice-creams' },
  { id: 'ic15', name: 'Ice Cream Sandwich', description: 'Ice cream between cookies', price: 130, image: iceCreamSandwich, category: 'ice-creams' },
];
