// THIS IS THE ONLY FILE YOU NEED TO EDIT.
//
// Adding a video: copy its YouTube link and paste it between the quotes after "video".
//   video: "https://youtu.be/XXXXXXXXXXX"      (Shorts and normal links also work)
// While "video" is empty, the page shows a frame marked "Placeholder".

const SITE = {
  name: "Jawaad",
  headline: "I edit Shorts and YouTube videos for sports creators.",
  intro: "Send me raw footage. Get back a cut people watch to the end. Almost every video here is a full edit, raw to final.",

  // When you have a showreel, paste its link here and it takes the top spot.
  // Until then, the sliding gallery is featured at the top.
  showreel: { title: "Showreel", video: "", length: "" },

  // Every longform video with this channel name goes in the sliding gallery.
  // Use "" to turn the gallery off.
  gallery: "YjR",

  // Put your best project first. Any line left as "" is hidden on the page.
  //   goal:   what the client or channel wanted
  //   work:   what you did (story cut, captions, sound, motion graphics)
  //   result: a real number, such as views or average watch time
  longform: [
    {
      title: "I finally saw Real Madrid live at the Bernabéu",
      video: "https://youtu.be/4BAtsxFKpYY",
      channel: "YjR",
      length: "28:38",
      goal: "",
      work: "",
      result: "320K views"
    },
    {
      title: "I sneaked in a live football match",
      video: "https://youtu.be/89OdzYNRdOo",
      channel: "Tameez Se W/ Yash",
      length: "",
      goal: "",
      work: "",
      result: ""
    },
    {
      title: "Predicting the 2026 FIFA World Cup",
      video: "https://youtu.be/MG194zkqWTo",
      channel: "YjR",
      length: "",
      goal: "",
      work: "",
      result: ""
    },
    {
      title: "Ronaldo flops in the World Cup? Hot takes",
      video: "https://youtu.be/Eaq49x03PDg",
      channel: "YjR",
      length: "",
      goal: "",
      work: "",
      result: ""
    },
    {
      title: "The lie that got Schumacher his F1 debut",
      video: "https://youtu.be/xHom9UU9vuk",
      channel: "GearUpF1",
      length: "",
      goal: "",
      work: "",
      result: ""
    },
    {
      title: "Monkey Man trailer re-edit",
      video: "https://youtu.be/XQdLWDHvh7Q",
      channel: "Jawaad Zafar",
      length: "",
      goal: "",
      work: "Re-cut from existing footage",
      result: ""
    },
    {
      title: "The Persian: a short film about a pet cat",
      video: "https://youtu.be/jwh5c5SdqIc",
      channel: "Jawaad Zafar",
      length: "",
      goal: "",
      work: "",
      result: ""
    }
  ],

  shorts: [
    {
      title: "What F1 drivers actually play after a race",
      video: "https://www.youtube.com/shorts/E2dFPUyuvPc",
      channel: "GearUpF1",
      length: "0:44",
      work: "",
      note: ""
    },
    {
      title: "Jemimah Rodrigues can bat anywhere",
      video: "https://www.youtube.com/shorts/4TZBTH6POBQ",
      channel: "Cricket by JB",
      length: "1:47",
      work: "",
      note: ""
    },
    {
      title: "5 F1 teammates who hated each other",
      video: "https://www.youtube.com/shorts/C1jqwcGpaYY",
      channel: "GearUpF1",
      length: "0:54",
      work: "",
      note: ""
    },
    {
      title: "We built the best F1 driver ever",
      video: "https://www.youtube.com/shorts/MPq-vO805Xs",
      channel: "GearUpF1",
      length: "0:51",
      work: "",
      note: ""
    }
  ],

  // Your own Instagram page, shown as a project. A reel appears once it has a
  // cover picture: put the image in this folder and write its file name.
  // Update the follower count now and then. Use  ownPage: null  to hide it.
  ownPage: {
    title: "Cinemind",
    handle: "_cinemind",
    about: "My own Instagram page for edits about movies, sports and more.",
    work: "",
    result: "2,800+ followers",
    reels: [
      { link: "https://www.instagram.com/reel/DeKdb1vSGRw/", cover: "" },
      { link: "https://www.instagram.com/reel/Ddev4tJSlsy/", cover: "" },
      { link: "https://www.instagram.com/reel/DZcipCkS9aO/", cover: "" }
    ]
  },

  // turnaround: for example "2 days". Shown as "Delivered in 2 days".
  services: [
    { name: "Shorts and Reels", detail: "Vertical edits with a strong hook, captions and sound design.", turnaround: "" },
    { name: "YouTube videos", detail: "Full edits from raw footage: story, pacing, graphics and audio mix.", turnaround: "" },
    { name: "Long video to Shorts", detail: "The best moments from a podcast or video, recut for vertical.", turnaround: "" }
  ],

  // Real quotes only. This section stays hidden while the list is empty.
  // Example: { quote: "What they said", name: "Their name", role: "Their channel" }
  testimonials: [],

  contact: {
    email: "jawaadmohd@gmail.com",
    whatsapp: "",    // number with country code, digits only
    instagram: "_cinemind"    // username without the @
  }
};
