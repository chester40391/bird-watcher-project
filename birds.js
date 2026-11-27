const BIRDS = [
  {
    "name": "Northern Cardinal",
    "kind": "Red songbird",
    "habitat": "Woodlands, gardens and backyard feeders",
    "description": "Male cardinals are brilliant red with a black face and upright crest. Females are warm brown with red highlights. Listen for clear, whistled songs throughout the year.",
    "image": "images/northern-cardinal.jpg",
    "credit": "Rhododendrites",
    "license": "CC BY-SA 4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Male_northern_cardinal_in_Central_Park_%2852612%29.jpg",
    "learn": "https://en.wikipedia.org/wiki/Northern_cardinal"
  },
  {
    "name": "Blue Jay",
    "kind": "Colorful corvid",
    "habitat": "Woodlands and suburban yards",
    "description": "Recognizable by its blue crest, white chest and black necklace, this clever bird is often heard before it is seen. It eats acorns, insects and seeds.",
    "image": "images/blue-jay.jpg",
    "credit": "Rhododendrites",
    "license": "CC BY-SA 4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Blue_jay_in_PP_%2830960%29.jpg",
    "learn": "https://en.wikipedia.org/wiki/Blue_jay"
  },
  {
    "name": "American Robin",
    "kind": "Thrush",
    "habitat": "Lawns, parks and woodlands",
    "description": "This familiar bird has a rusty orange breast and gray-brown back. Watch it hop across lawns and pause to locate earthworms.",
    "image": "images/american-robin.jpg",
    "credit": "Rhododendrites",
    "license": "CC BY-SA 4.0",
    "source": "https://commons.wikimedia.org/wiki/File:American_robin_%2871307%29.jpg",
    "learn": "https://en.wikipedia.org/wiki/American_robin"
  },
  {
    "name": "Bald Eagle",
    "kind": "Bird of prey",
    "habitat": "Lakes, rivers and coasts",
    "description": "Adults have a striking white head and tail, dark body and powerful yellow bill. These large raptors often perch near open water in search of fish.",
    "image": "images/bald-eagle.jpg",
    "credit": "Andy Morffew from Itchen Abbas, Hampshire, UK",
    "license": "CC BY 2.0",
    "source": "https://commons.wikimedia.org/wiki/File:Bald_eagle_about_to_fly_in_Alaska_%282016%29.jpg",
    "learn": "https://en.wikipedia.org/wiki/Bald_eagle"
  },
  {
    "name": "American Goldfinch",
    "kind": "Finch",
    "habitat": "Meadows, gardens and open fields",
    "description": "Breeding males are vivid yellow with black wings and a black cap. Goldfinches favor small seeds, especially thistle and sunflower.",
    "image": "images/american-goldfinch.jpg",
    "credit": "Rodney Campbell",
    "license": "CC BY 2.0",
    "source": "https://commons.wikimedia.org/wiki/File:Carduelis_tristis_-Michigan%2C_USA_-male-8.jpg",
    "learn": "https://en.wikipedia.org/wiki/American_goldfinch"
  },
  {
    "name": "Eastern Bluebird",
    "kind": "Thrush",
    "habitat": "Open fields, orchards and woodland edges",
    "description": "With bright blue upperparts and a rusty breast, this cavity-nesting bird often hunts insects from low perches.",
    "image": "images/eastern-bluebird.jpg",
    "credit": "Sandysphotos2009",
    "license": "CC BY 2.0",
    "source": "https://commons.wikimedia.org/wiki/File:Sialia_sialis_-Michigan%2C_USA_-pair-8c.jpg",
    "learn": "https://en.wikipedia.org/wiki/Eastern_bluebird"
  },
  {
    "name": "Red-Tailed Hawk",
    "kind": "Bird of prey",
    "habitat": "Open country and roadsides",
    "description": "A broad-winged hawk frequently seen soaring in circles or perched on utility poles. Mature birds have a reddish tail.",
    "image": "images/red-tailed-hawk.jpg",
    "credit": "Becky Matsubara from El Sobrante, California",
    "license": "CC BY 2.0",
    "source": "https://commons.wikimedia.org/wiki/File:Red-tailed_Hawk_%2845812546121%29.jpg",
    "learn": "https://en.wikipedia.org/wiki/Red-tailed_hawk"
  },
  {
    "name": "Great Blue Heron",
    "kind": "Wading bird",
    "habitat": "Wetlands, ponds and rivers",
    "description": "A tall, gray-blue wading bird with a long neck and dagger-like bill. It stands patiently in shallow water before striking at fish.",
    "image": "images/great-blue-heron.jpg",
    "credit": "DallasPenner",
    "license": "CC BY-SA 4.0",
    "source": "https://commons.wikimedia.org/wiki/File:GreatBlueHeronInARiver.jpg",
    "learn": "https://en.wikipedia.org/wiki/Great_blue_heron"
  },
  {
    "name": "Ruby-Throated Hummingbird",
    "kind": "Hummingbird",
    "habitat": "Gardens and woodland edges",
    "description": "A tiny, quick-moving visitor to tubular flowers. Males have a brilliant ruby throat that can look dark in the shade.",
    "image": "images/ruby-throated-hummingbird.jpg",
    "credit": "jeffreyw",
    "license": "CC BY 2.0",
    "source": "https://commons.wikimedia.org/wiki/File:Archilochus_colubris_-flying_-male-8.jpg",
    "learn": "https://en.wikipedia.org/wiki/Ruby-throated_hummingbird"
  },
  {
    "name": "Downy Woodpecker",
    "kind": "Woodpecker",
    "habitat": "Woodlands and backyard feeders",
    "description": "This small black-and-white woodpecker has a short bill and white back. Males sport a small red patch on the rear of the head.",
    "image": "images/downy-woodpecker.jpg",
    "credit": "Cephas",
    "license": "CC BY-SA 4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Dryobates_pubescens_UL_03.jpg",
    "learn": "https://en.wikipedia.org/wiki/Downy_woodpecker"
  },
  {
    "name": "Cedar Waxwing",
    "kind": "Songbird",
    "habitat": "Open woodland, orchards and berry shrubs",
    "description": "Silky brown plumage, a black mask and yellow tail tip make this sociable berry-eating bird distinctive. Look for flocks in fruiting trees.",
    "image": "images/cedar-waxwing.jpg",
    "credit": "Rhododendrites",
    "license": "CC BY-SA 4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Cedar_waxwing_in_pokeweed_%2810132%29.jpg",
    "learn": "https://en.wikipedia.org/wiki/Cedar_waxwing"
  },
  {
    "name": "Mallard",
    "kind": "Waterfowl",
    "habitat": "Ponds, marshes and lakes",
    "description": "The male has a glossy green head, yellow bill and chestnut breast. Females have mottled brown plumage. Both dabble for food in shallow water.",
    "image": "images/mallard.jpg",
    "credit": "Richard Bartz",
    "license": "CC BY-SA 2.5",
    "source": "https://commons.wikimedia.org/wiki/File:Anas_platyrhynchos_male_female_quadrat.jpg",
    "learn": "https://en.wikipedia.org/wiki/Mallard"
  }
];
