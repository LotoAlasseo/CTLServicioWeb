import React, { useState } from 'react';
import { useStateValue } from '../../contexto/store';
import { agregarImagen } from '../../actions/TecnicoAction';

import ImageUploading from 'react-images-uploading';

import Card from "../../components/Card/Card.js";
import CardHeader from "../../components/Card/CardHeader.js";
import CardBody from "../../components/Card/CardBody.js";
import CardFooter from "../../components/Card/CardFooter.js";
import GridContainer from '../../components/Grid/GridContainer';
import GridItem from '../../components/Grid/GridItem';
import { CircularProgress, Icon } from '@material-ui/core';
import { Save, Cancel, SkipNext } from '@material-ui/icons';
import Button from "../../components/CustomButtons/Button.js";


function AgregarEvidencias(props) {
    let Paramvalue = props.match.params.id;

    const [,dispatch] = useStateValue();

    const [images, setImages] = React.useState([]);
    const maxNumber = 1;

    const [intento, setIntento] = useState(0);

    const [valPhoto, setValPhoto] = useState(1);

    const [loading, setLoading] = React.useState(false);

    const onChange = (imageList, addUpdateIndex) => {
        // data for submit
        // console.log(imageList, addUpdateIndex);
        setImages(imageList);
    };

    const validar = e => {
        if (!loading) {
            setLoading(true);
            let valida = true;

            if (images.length > 0) {
                setValPhoto(1);
            } else {
                setValPhoto(0);
                valida = false;
            }

            if (!valida) {
                dispatch({
                    type: "OPEN_SNACKBAR",
                    openMensaje: {
                        open: true,
                        mensaje: "Debe agregar una imagen para continuar",
                        severity: "error"
                    }
                })
                setLoading(false);
            }
            else {
                setIntento(intento + 1);

                let imf1 = {
                    Seguimiento: Paramvalue,
                    ServicioId: 0,
                    Imagen: images[0].data_url
                }

                agregarImagen(imf1).then(response => {
                    setLoading(false);

                    if (response.status === 200) {
                        dispatch({
                            type: "OPEN_SNACKBAR",
                            openMensaje: {
                                open: true,
                                mensaje: "Se ha guardardo la imagen.",
                                severity: "success"
                            }
                        });
                        
                        setImages([]);
                        if (intento === 4) {
                            props.history.replace(`/tecnico/agregar/${Paramvalue}`);
                        }
                    } else {
                        dispatch({
                            type: "OPEN_SNACKBAR",
                            openMensaje: {
                                open: true,
                                mensaje: "No se pudo guardar la imagen." + response,
                                severity: "error"
                            }
                        });
                        setIntento(intento - 1);
                    }
                }).catch(setLoading(false));
            }
        }
    }

    const cancelar = e => {

        setLoading(false);

        if (intento > 0) {
            props.history.replace(`/tecnico/agregar/${Paramvalue}`);
        }
        else {
            dispatch({
                type: "OPEN_SNACKBAR",
                openMensaje: {
                    open: true,
                    mensaje: "Hay que agregar al menos una imagen para continuar.",
                    severity: "error"
                }
            });
        }
    }

    return (
        <div>{console.log("images", images) }
            {loading ?
                <>
                    <Card>
                        <CardBody>
                            <GridContainer justifyContent="flex-end">
                                <GridItem xs={6} sm={6} md={6}>
                                    Subiendo Información Fotografía {intento}
                                </GridItem>
                                <GridItem xs={6} sm={6} md={6}>
                                        <CircularProgress color="secondary" />
                                </GridItem>
                            </GridContainer>
                        </CardBody>
                        <CardFooter>
                            <Button variant="contained" onClick={cancelar} round fullWidth type="submit">
                                <Cancel /> Cancelar
                            </Button>
                        </CardFooter>
                    </Card>
                </>
                :
                <>
                    <ImageUploading
                        multiple
                        value={images}
                        onChange={onChange}
                        maxNumber={maxNumber}
                        dataURLKey="data_url"
                        resolutionType='less'
                    >
                        {({
                            imageList,
                            onImageUpload,
                            onImageRemoveAll,
                            onImageUpdate,
                            onImageRemove,
                        }) => (
                            // write your building UI
                            <Card>
                                <CardHeader color={valPhoto === 1 ? "info" : "danger"}>
                                    <GridContainer>
                                        <GridItem xs={2} sm={2} md={2}>
                                            <Icon>
                                                image
                                            </Icon>
                                        </GridItem>
                                        <GridItem xs={10} sm={10} md={10}>
                                            Seleccionar Fotografias {intento > 0 ? `(${intento} fotografías enviadas)` : ""}
                                        </GridItem>
                                    </GridContainer>
                                </CardHeader>
                                <CardBody>
                                    {imageList.map((image, index) => (
                                        <GridContainer key={index} alignItems="center" justifyContent="center">
                                            <GridItem xs={12} sm={12} md={12}>
                                                <img src={image['data_url']} alt="" width="250" style={{ display: "block", margin: "3 auto", border: "1px black" }} />
                                            </GridItem>
                                        </GridContainer>
                                    ))}
                                </CardBody>
                                <CardFooter >
                                    <Button onClick={onImageUpload} color={valPhoto === 1 ? "info" : "danger"} round fullWidth>
                                        <Icon>add_photo_alternate</Icon> Agregar
                                    </Button>
                                    <Button onClick={onImageRemoveAll} round fullWidth>
                                        <Icon>delete_forever</Icon> Eliminar
                                    </Button>
                                </CardFooter>
                            </Card>
                        )}
                    </ImageUploading>
                    <Card>
                        <CardBody>
                            <GridContainer justifyContent="flex-end">
                                <GridItem xs={12} sm={12} md={6}>
                                    <Button variant="contained" color="success" onClick={validar} disabled={loading} round fullWidth>
                                        <Save /> Guardar
                                    </Button>
                                </GridItem>
                                <GridItem xs={12} sm={12} md={6}>
                                    <Button variant="contained" onClick={cancelar} round fullWidth type="submit">
                                        <SkipNext /> Continuar
                                    </Button>
                                </GridItem>
                            </GridContainer>
                        </CardBody>
                    </Card>
                </>}
        </div>
    );
}

export default AgregarEvidencias;