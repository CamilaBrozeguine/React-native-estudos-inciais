import {Text, StyleSheet, TouchableOpacityProps, TouchableOpacity}  from 'react-native';

type ButtonProps = TouchableOpacityProps & {
    title: string;
}

export function Button({ title, ...rest }: ButtonProps) {
    return(
        <TouchableOpacity style={styles.container} {...rest}>
            <Text style={styles.label}>{title}</Text>
        </TouchableOpacity>
    )
}

const styles = StyleSheet.create({
    container: {
        width: "100%",
        height: 48,
        borderRadius: 8,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#007AFF",
        marginTop: 16,
    },
    label: {
        color: "#FFFFFF",
        fontSize: 16,
        fontWeight: 600,
        
    }
});
