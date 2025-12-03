import { createI18n } from 'vue-i18n'

const messages = {
  en: {
    nav: {
      home: 'Home',
      about: 'About Me',
      education: 'Education',
      experience: 'Experience',
      projects: 'Projects',
      hobbies: 'Hobbies'
    },
    home: {
      welcome: 'Welcome to My Portfolio',
      intro: 'I am a passionate developer with expertise in modern web technologies',
      viewWork: 'View My Work',
      contact: 'Contact Me'
    },
    about: {
      title: 'About Me',
      description: 'Experienced software developer with strong background in web development and problem-solving skills.',
      skills: 'Skills',
      contactInfo: 'Contact Information'
    },
    education: {
      title: 'Education Background',
      degree1: 'Bachelor of Science in Computer Science',
      school1: 'Royal University of Phnom Penh',
      year1: '2018-2022',
      degree2: 'High School Diploma',
      school2: 'Sisowath High School',
      year2: '2012-2018'
    },
    experience: {
      title: 'Work Experience',
      job1: {
        title: 'Senior Frontend Developer',
        company: 'Tech Company Cambodia',
        period: '2022 - Present',
        description: 'Developed and maintained web applications using Vue.js and React'
      },
      job2: {
        title: 'Junior Web Developer',
        company: 'Digital Solutions Co.',
        period: '2021 - 2022',
        description: 'Built responsive websites and implemented UI/UX designs'
      }
    },
    hobbies: {
      title: 'Hobbies & Interests',
      coding: 'Coding',
      reading: 'Reading',
      gaming: 'Gaming',
      photography: 'Photography',
      travel: 'Traveling'
    }
  },
  km: {
    nav: {
      home: 'ទំព័រដើម',
      about: 'អំពីខ្ញុំ',
      education: 'ការអប់រំ',
      experience: 'បទពិសោធន៍',
      projects: 'គម្រោង',
      hobbies: 'ការចំណាប់អារម្មណ៍'
    },
    home: {
      welcome: 'សូមស្វាគមន៍មកកាន់ Portfolio របស់ខ្ញុំ',
      intro: 'ខ្ញុំជាអ្នកអភិវឌ្ឍន៍ដែលមានចំណាប់អារម្មណ៍ខ្ពស់ និងមានជំនាញក្នុងបច្ចេកវិទ្យាវេបសម័យ',
      viewWork: 'មើលការងារ',
      contact: 'ទំនាក់ទំនង'
    },
    about: {
      title: 'អំពីខ្ញុំ',
      description: 'អ្នកអភិវឌ្ឍន៍សូហ្វវែរដែលមានបទពិសោធន៍ មានជំនាញខ្លាំងក្នុងការអភិវឌ្ឍគេហទំព័រ និងជំនាញក្នុងការដោះស្រាយបញ្ហា។',
      skills: 'ជំនាញ',
      contactInfo: 'ព័ត៌មានទំនាក់ទំនង'
    },
    education: {
      title: 'ប្រវត្តិអប់រំ',
      degree1: 'បរិញ្ញាប័ត្រវិទ្យាសាស្ត្រផ្នែកវិទ្យាសាស្ត្រកុំព្យូទ័រ',
      school1: 'សកលវិទ្យាល័យភូមិន្ទភ្នំពេញ',
      year1: '២០១៨-២០២២',
      degree2: 'វិញ្ញាបនបត្រទុតិយភូមិ',
      school2: 'វិទ្យាល័យស៊ីសុវត្ថិ',
      year2: '២០១២-២០១៨'
    },
    experience: {
      title: 'បទពិសោធន៍ការងារ',
      job1: {
        title: 'អ្នកអភិវឌ្ឍន៍ Frontend ជាន់ខ្ពស់',
        company: 'Tech Company Cambodia',
        period: '២០២២ - បច្ចុប្បន្ន',
        description: 'អភិវឌ្ឍ និងថែទាំកម្មវិធីគេហទំព័រដោយប្រើ Vue.js និង React'
      },
      job2: {
        title: 'អ្នកអភិវឌ្ឍន៍គេហទំព័រ',
        company: 'Digital Solutions Co.',
        period: '២០២១ - ២០២២',
        description: 'សាងសង់គេហទំព័រដែលឆ្លើយតបបាន និងអនុវត្តការរចនា UI/UX'
      }
    },
    hobbies: {
      title: 'ការចំណាប់អារម្មណ៍',
      coding: 'ការសរសេរកូដ',
      reading: 'ការអាន',
      gaming: 'ការលេងហ្គេម',
      photography: 'ការថតរូប',
      travel: 'ការធ្វើដំណើរ'
    }
  }
}

// Keep this configuration block which uses the above variables to export the module
const i18n = createI18n({
  legacy: true, // Use legacy API
  locale: 'km',
  fallbackLocale: 'km',
  messages
})

export default i18n
