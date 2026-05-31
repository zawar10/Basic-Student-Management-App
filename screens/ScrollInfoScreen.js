import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const SKILLS = [
  'React Native',
  'JavaScript',
  'TypeScript',
  'Expo',
  'Navigation',
  'APIs',
  'UI Design',
];

const PROJECTS = [
  { id: '1', title: 'Student Portal', description: 'Campus enrollment system' },
  { id: '2', title: 'Attendance Tracker', description: 'Daily class check-ins' },
  { id: '3', title: 'Grade Calculator', description: 'GPA and report cards' },
  { id: '4', title: 'Library App', description: 'Book search and reservations' },
];

export default function ScrollInfoScreen({ route, navigation }) {
  const studentName = route.params?.studentName ?? 'Student';
  const companyName = route.params?.companyName ?? 'Company';

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.verticalContent}>
        <View style={styles.greetingCard}>
          <Text style={styles.greetingTitle}>Hello, {studentName}!</Text>
          <Text style={styles.greetingSubtitle}>Company: {companyName}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionHeading}>About</Text>
          <Text style={styles.sectionBody}>
            This screen demonstrates vertical scrolling with nested horizontal
            scroll areas. Use it to explore skills and projects related to mobile
            development and student management workflows.
          </Text>
          <Text style={styles.sectionBody}>
            Pull and scroll vertically to move between sections. In the Skills
            section, swipe horizontally to browse skill badges.
          </Text>
          <Text style={styles.sectionBody}>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.  
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.  
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.  
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.    
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionHeading}>Skills</Text>
          <ScrollView
            horizontal={true}
            nestedScrollEnabled={true}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.horizontalList}
          >
            {SKILLS.map((skill) => (
              <View key={skill} style={styles.skillBadge}>
                <Text style={styles.skillBadgeText}>{skill}</Text>
              </View>
            ))}
          </ScrollView>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionHeading}>Projects</Text>
          <ScrollView
            horizontal={true}
            nestedScrollEnabled={true}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.horizontalList}
          >
            {PROJECTS.map((project) => (
              <View key={project.id} style={styles.projectCard}>
                <Text style={styles.projectTitle}>{project.title}</Text>
                <Text style={styles.projectDescription}>
                  {project.description}
                </Text>
              </View>
            ))}
          </ScrollView>
        </View>

        <TouchableOpacity
          style={styles.homeButton}
          onPress={() => navigation.popToTop()}
        >
          <Text style={styles.homeButtonText}>Back to Home</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  verticalContent: {
    padding: 16,
    paddingBottom: 40,
  },
  greetingCard: {
    backgroundColor: 'black',
    borderRadius: 14,
    padding: 20,
    marginBottom: 20,
  },
  greetingTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: 'white',
    marginBottom: 6,
  },
  greetingSubtitle: {
    fontSize: 15,
    color: 'white',
  },
  section: {
    marginBottom: 24,
  },
  sectionHeading: {
    fontSize: 20,
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: 10,
  },
  sectionBody: {
    fontSize: 15,
    color: '#475569',
    lineHeight: 22,
    marginBottom: 8,
  },
  horizontalList: {
    paddingVertical: 4,
    gap: 12,
  },
  skillBadge: {
    backgroundColor: 'gray',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 10,
    marginRight: 10,
    borderWidth: 1,
    borderColor: 'black',
  },
  skillBadgeText: {
    fontSize: 14,
    fontWeight: '600',
    color: 'white',
  },
  projectCard: {
    width: 220,
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginRight: 12,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  projectTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: 6,
  },
  projectDescription: {
    fontSize: 13,
    color: '#64748b',
    lineHeight: 18,
  },
  homeButton: {
    backgroundColor: 'black',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 8,
  },
  homeButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
});
