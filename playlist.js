let playlist = [
    "Mona Lisa - Porter Robinson",
    "Man at the Garden - Kendrick Lamar",
    "Bohemian Rhapsody - Queen",
    "Stairway to Heaven - Led Zeppelin",
    "Sweet Child O' Mine - Guns N' Roses",
    "Hotel California - Eagles",
    "Don't Stop Believin' - Journey"
];

for (let i = 0; i < Math.min(5, playlist.length); i++) {
    console.log(`${i + 1}. ${playlist[i]}`);
}
