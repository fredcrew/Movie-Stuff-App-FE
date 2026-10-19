import { StyleSheet, Text, View } from "react-native";

const TermsAndConditions = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Terms and Conditions</Text>
      <Text style={styles.subHeading}>Last updated: 21 September 2025</Text>

      <Text style={styles.sectionTitle}>1. Acceptance of Terms</Text>
      <Text style={styles.text}>
        By creating an account or using MovieStuff (“the Platform”), you agree
        to these Terms and Conditions (“Terms”). If you do not agree, please do
        not use the Platform.
      </Text>

      <Text style={styles.sectionTitle}>2. Eligibility</Text>
      <Text style={styles.text}>
        You must be at least 13 years old to use the Platform.
      </Text>

      <Text style={styles.sectionTitle}>3. User Accounts</Text>
      <Text style={styles.text}>
        • You are responsible for maintaining the confidentiality of your login
        information.{"\n"}• You agree not to share your account or impersonate
        another person.{"\n"}• We may suspend or terminate accounts that violate
        these Terms.
      </Text>

      <Text style={styles.sectionTitle}>4. Content You Post</Text>
      <Text style={styles.text}>
        • You may post reviews, ratings, comments, and related content (“User
        Content”).{"\n"}• You retain ownership of your User Content but grant
        MovieStuff a worldwide, royalty-free, sublicensable license to display,
        distribute, and promote it within the Platform.{"\n"}• You must not post
        unlawful, harmful, or infringing content.
      </Text>

      <Text style={styles.sectionTitle}>5. Prohibited Conduct</Text>
      <Text style={styles.text}>
        You agree not to:{"\n"}• Use the Platform for unlawful purposes.{"\n"}•
        Harass, abuse, or threaten others.{"\n"}• Post spam, misleading, or
        malicious content.{"\n"}• Attempt to hack, disrupt, or reverse-engineer
        the Platform.
      </Text>

      <Text style={styles.sectionTitle}>6. Intellectual Property</Text>
      <Text style={styles.text}>
        All rights to the Platform, including design, software, and branding,
        belong to MovieStuff or its licensors. Unauthorized use is prohibited.
      </Text>

      <Text style={styles.sectionTitle}>7. Disclaimer of Warranties</Text>
      <Text style={styles.text}>
        The Platform is provided “as is” without warranties of any kind. We do
        not guarantee uninterrupted or error-free service.
      </Text>

      <Text style={styles.sectionTitle}>8. Limitation of Liability</Text>
      <Text style={styles.text}>
        To the maximum extent permitted by law:{"\n"}• Our liability is limited
        to the greater of (a) the amount you paid to use the Platform in the
        past 12 months, or (b) $100 USD.{"\n"}• We are not liable for indirect,
        incidental, or consequential damages.
      </Text>

      <Text style={styles.sectionTitle}>9. Time Limit on Claims</Text>
      <Text style={styles.text}>
        Any claim arising from your use of the Platform must be filed within one
        (1) year of the event giving rise to the claim. After that, the claim is
        permanently barred.
      </Text>

      <Text style={styles.sectionTitle}>10. Dispute Resolution</Text>
      <Text style={styles.text}>
        • First, we encourage informal negotiations to resolve disputes.{"\n"}•
        If unresolved, disputes will be settled by binding arbitration, not
        court litigation, except where prohibited by law.{"\n"}• You waive the
        right to participate in class actions against MovieStuff.
      </Text>

      <Text style={styles.sectionTitle}>11. Termination</Text>
      <Text style={styles.text}>
        We may suspend or terminate your access if you violate these Terms. You
        may also close your account at any time.
      </Text>

      <Text style={styles.sectionTitle}>12. Compliance with Laws</Text>
      <Text style={styles.text}>
        You agree to comply with applicable laws, including data protection and
        intellectual property laws. The Platform does not require compliance
        with industry-specific regulations (e.g., HIPAA, PCI DSS) as it is not
        intended for regulated industries.
      </Text>

      <Text style={styles.sectionTitle}>13. Governing Law</Text>
      <Text style={styles.text}>
        These Terms are governed by the laws of [Your Country/Region], without
        regard to conflicts of law.
      </Text>

      <Text style={styles.sectionTitle}>14. Changes to Terms</Text>
      <Text style={styles.text}>
        We may update these Terms from time to time. Continued use of the
        Platform after changes means you accept the new Terms.
      </Text>

      {/* <Text style={styles.sectionTitle}>15. Contact Us</Text>
      <Text style={styles.text}>
        If you have questions, contact us at:{"\n"}
        📧 support@moviestuff.co
      </Text> */}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 10,
  },
  heading: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 10,
  },
  subHeading: {
    fontSize: 14,
    marginBottom: 20,
    color: "#666",
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginTop: 15,
    marginBottom: 5,
  },
  text: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 10,
    color: "#333",
  },
});

export default TermsAndConditions;
