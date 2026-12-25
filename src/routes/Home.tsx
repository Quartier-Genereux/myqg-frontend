import Alert from "@mui/material/Alert";
import Typography from "@mui/material/Typography";
import { Link, NavLink } from "react-router";

export function Home() {
  return (
    <>
      <Typography variant="h2">
        Bienvenue dans la nouvelle version de ton espace bénévole du Quartier
        Généreux
      </Typography>

      <Typography>
        Cet espace te permet de voir{" "}
        <NavLink to="/planning">le PLANNING</NavLink> des services et de
        t'inscrire sur un créneau.
      </Typography>

      <Typography>
        Les <strong>GO</strong> sont les référent·es de service ( Généreuses
        Organisatrices et Généreux Organisateurs) qui ont des connaissances
        supplémentaires et ont été formé·es pour cela. Les <strong>BG</strong>{" "}
        sont les Bénévoles Généreuses et Généreux ! En temps normal, deux
        bénévoles sont prévus par service : <strong>1 GO et 1 BG</strong>. Des
        BG supplémentaires peuvent s'inscrire lors de certains événements. Aucun
        service ne peut se faire sans au moins 1 GO et 1 BG. Des codes de
        couleur te permettent de visualiser rapidement les créneaux encore
        incomplets.
      </Typography>

      <Alert severity="warning">
        Attention : ne pas se désinscrire d'un service quand il est dans moins
        de 2 jours. Il faut d'abord informer l'équipe Capitainerie, et si
        possible trouver une remplaçante ou un remplaçant.
      </Alert>

      <Typography>
        Les animations qui ont lieu dans la journée sont indiquées dans le
        planning. Tu peux parfois t'y inscrire pour aider en tant que
        co-référent·e. Ceci est géré par l'équipe Animation.
      </Typography>

      <Typography>
        Tu trouveras également dans cet espace{" "}
        <NavLink to="/memo">les procédures</NavLink> à suivre obligatoirement
        pendant les services, ainsi que des guides d'utilisation et autres
        documents d'information.
      </Typography>

      <Typography>
        Enfin, merci de rejoindre le groupe "QG - Bénévoles" sur l'application
        Telegram (smartphone ou ordinateur), afin de faciliter les
        communications entre bénévoles :{" "}
        <Link to="https://t.me/+QrvkJw60w242NmU0">
          Cliquer ici pour rejoindre
        </Link>
        .
      </Typography>

      <Typography>
        <strong>À bientôt en service !</strong>
      </Typography>
    </>
  );
}
